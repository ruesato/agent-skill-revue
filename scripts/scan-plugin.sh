#!/usr/bin/env bash
# Scan the plugin's skills and its Claude Code mod with NVIDIA SkillSpector,
# and fail on any finding the baseline does not suppress.
#
# Adapted from crodris/skills (MIT), bin/scan-skills.sh, via
# ruesato/agent-skills-lastcall and ruesato/agent-skill-floreo.
#
# Usage:
#   scripts/scan-plugin.sh [target ...]   # default: every skills/<name>/ with a SKILL.md, then hooks/
#
# Environment:
#   SKILLSPECTOR_LLM=1   also run the LLM semantic stage (needs provider credentials,
#                        e.g. SKILLSPECTOR_PROVIDER=anthropic and ANTHROPIC_API_KEY)
#   REPORT_DIR=<dir>     write a JSON and a Markdown report per target into <dir>
#
# Reviewed false positives are suppressed in .skillspector-baseline.yaml, each
# with a written reason. Suppressed findings stay in the JSON reports.
#
# Each target is scanned once and its Markdown report is rendered from that
# scan's JSON: the scanner is not fully deterministic, so a second scan could
# contradict the verdict that gated CI. A scanner crash is counted apart from
# findings, so a target that was never assessed never reads as clean.
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

if ! command -v skillspector >/dev/null 2>&1; then
  echo "skillspector not found. Install the pinned version with:" >&2
  echo "  uv tool install git+https://github.com/NVIDIA/skillspector.git@9af01233e8f77a83c230829787e243e56d5c24e7" >&2
  exit 1
fi

targets=("$@")
if [ ${#targets[@]} -eq 0 ]; then
  for d in skills/*/; do
    [ -f "$d/SKILL.md" ] && targets+=("${d%/}")
  done
  # The mod has no SKILL.md. SkillSpector scans it as a plain folder.
  targets+=(hooks)
fi

scan_flags=()
if [ "${SKILLSPECTOR_LLM:-0}" = "1" ]; then
  scan_mode="static + LLM semantic stage"
else
  scan_mode="static only (--no-llm)"
  scan_flags+=(--no-llm)
fi

baseline=".skillspector-baseline.yaml"
baseline_flags=()
if [ -f "$baseline" ]; then
  baseline_flags=(--baseline "$baseline")
  baseline_state="$baseline"
else
  baseline_state="none ($baseline not found)"
fi

echo "skillspector $(skillspector --version 2>/dev/null || echo 'version unknown')"
echo "scan mode: $scan_mode"
echo "baseline:  $baseline_state"
echo

[ -n "${REPORT_DIR:-}" ] && mkdir -p "$REPORT_DIR"

failures=0
crashes=0
for target in "${targets[@]}"; do
  target="${target%/}"
  if [ ! -d "$target" ]; then
    echo "error: $target is not a folder" >&2
    exit 1
  fi
  name="$(basename "$target")"
  json="$(mktemp)"

  # skillspector is documented to exit 0, but a crash can still exit non-zero.
  if ! skillspector scan "$target" ${scan_flags[@]+"${scan_flags[@]}"} ${baseline_flags[@]+"${baseline_flags[@]}"} \
    --format json --output "$json" >/dev/null; then
    echo "ERROR: skillspector crashed while scanning $target" >&2
    crashes=$((crashes + 1))
    rm -f "$json"
    continue
  fi

  set +e
  summary="$(python3 - "$json" "$target" <<'PY'
import json, sys
report = json.load(open(sys.argv[1]))
risk = report["risk_assessment"]
coverage = report.get("analysis_completeness", {})
active = report["issues"]
print(
    f"{sys.argv[2]}: score {risk['score']}/100 ({risk['severity']}, "
    f"{risk['recommendation']}) | active {len(active)} | "
    f"suppressed {report['suppressed_count']} | "
    f"coverage {coverage.get('status', 'unknown')} "
    f"({coverage.get('coverage_percent', '?')}% of files fully inspected)"
)
for issue in active:
    loc = issue["location"]
    print(f"  {issue['id']} {issue['pattern']} [{issue['severity']}] "
          f"{loc['file']}:{loc['start_line']}")
if not report.get("execution_successful", True):
    sys.exit(2)
sys.exit(1 if active else 0)
PY
)"
  status=$?
  set -e
  echo "$summary"

  if [ -n "${REPORT_DIR:-}" ]; then
    cp "$json" "$REPORT_DIR/$name.json"
    python3 - "$json" "$target" "$scan_mode" > "$REPORT_DIR/$name.md" <<'PY'
import json, sys
report = json.load(open(sys.argv[1]))
risk = report["risk_assessment"]
coverage = report.get("analysis_completeness", {})
print(f"# SkillSpector report: {sys.argv[2]}\n")
print(f"- Score: {risk['score']}/100 ({risk['severity']})")
print(f"- Recommendation: {risk['recommendation']}")
print(f"- Scan mode: {sys.argv[3]}")
print(f"- Coverage: {coverage.get('status', 'unknown')}")
print(f"- Active findings: {len(report['issues'])}")
print(f"- Suppressed findings: {report['suppressed_count']}")

def code_fence(text):
    # A backtick run as long as the fence would close it early.
    n = 3
    while "`" * n in text:
        n += 1
    return "`" * n

def emit(title, findings, suppressed):
    print(f"\n## {title}\n")
    if not findings:
        print("None.")
        return
    for f in findings:
        loc = f.get("location") or {}
        where = f"{loc.get('file', '?')}:{loc.get('start_line', '?')}"
        print(f"### {f.get('id', '?')} {f.get('pattern', '')} [{f.get('severity', '?')}] {where}\n")
        for key in ("finding", "explanation", "remediation"):
            if f.get(key):
                print(f"- **{key.capitalize()}**: {f[key]}")
        if suppressed and f.get("suppression_reason"):
            print(f"- **Suppression reason**: {f['suppression_reason']}")
        if f.get("code_snippet"):
            fence = code_fence(f["code_snippet"])
            print(f"\n{fence}\n{f['code_snippet']}\n{fence}")
        print()

emit("Active findings", report["issues"], suppressed=False)
emit("Suppressed findings", report.get("suppressed", []), suppressed=True)
gaps = coverage.get("ledger_exceptions", [])
if gaps:
    print("\n## Not fully inspected\n")
    for e in gaps:
        print(f"- {e.get('path', '?')}:{e.get('start_line') or ''} {e.get('reason_code', '?')}. {e.get('message', '')}")
PY
  fi
  rm -f "$json"

  case "$status" in
    0) ;;
    2)
      echo "ERROR: skillspector reported an unsuccessful scan of $target" >&2
      crashes=$((crashes + 1))
      ;;
    *) failures=$((failures + 1)) ;;
  esac
done

if [ "$failures" -gt 0 ] || [ "$crashes" -gt 0 ]; then
  echo
  if [ "$failures" -gt 0 ]; then
    echo "FAIL: $failures target(s) have findings the baseline does not suppress." >&2
    echo "Fix the finding, or if it is a reviewed false positive, add its fingerprint" >&2
    echo "with a written reason to $baseline." >&2
  fi
  if [ "$crashes" -gt 0 ]; then
    echo "FAIL: the scan did not finish on $crashes target(s); they were NOT assessed." >&2
    echo "Check the install and any provider credentials, then run it again." >&2
  fi
  exit 1
fi

echo
echo "PASS: no unsuppressed findings in ${#targets[@]} target(s) ($scan_mode)."
