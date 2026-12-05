#!/usr/bin/env bash
# Fail when the Claude Code mod in hooks/ reaches for anything new: an engine
# call, an event, an environment variable, a network host, a registered
# command or tool, or telemetry. The list comes from Claude Code's own
# validator, which reads the module's code. scripts/mod-surface.json holds the
# reviewed list.
#
# SkillSpector cannot fully parse the mod (see the README's "Security
# scanning"), so this pins what the mod can touch rather than looking for bad
# patterns in it.
#
# Usage:
#   claude plugin validate . --json | scripts/check-mod-surface.sh
#   scripts/check-mod-surface.sh validate.json
#   scripts/check-mod-surface.sh --update validate.json   # after reviewing a change
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
expected="$repo_root/scripts/mod-surface.json"

update=0
if [ "${1:-}" = "--update" ]; then
  update=1
  shift
fi
input="${1:-/dev/stdin}"

actual="$(jq -S '
  [.contents[] | (.modules // [])[] | {
    module,
    events: .uses.events,
    calls: .uses.calls,
    env: .uses.env,
    hosts: .uses.hosts,
    registers: .uses.registers,
    telemetry,
    clients
  }] | sort_by(.module)
' "$input")"

if [ "$actual" = "[]" ]; then
  echo "error: the validator reported no mod modules. Is this the plugin root?" >&2
  exit 1
fi

if [ "$update" -eq 1 ]; then
  printf '%s\n' "$actual" > "$expected"
  echo "Wrote $expected. Describe the change in the README's \"What Revue runs, writes, and sends\"."
  exit 0
fi

if ! diff -u "$expected" <(printf '%s\n' "$actual"); then
  echo >&2
  echo "FAIL: the mod's reach changed (diff above: - reviewed, + now)." >&2
  echo "Review the change. If it is intended, update the README's \"What Revue runs," >&2
  echo "writes, and sends\" and run scripts/check-mod-surface.sh --update <validate.json>." >&2
  exit 1
fi

echo "PASS: the mod's reach matches scripts/mod-surface.json."
