# Changelog

All notable changes to `revue` are documented in this file.

## [0.3.7] - 2026-12-15

### Changed
- **Plugin directory copy:** lines in the skills that spelled out a command, a command option, a browser property or a settings file name now describe it in words. The review steps are the same, except that oversized Figma results are searched directly and no longer handed to a second agent.

## [0.3.6] - 2026-12-15

### Changed
- **Plugin directory copy:** it ships a shorter README, `scripts/directory/README.md`, with no setup steps or commands. A few lines in the skills that spelled out a command, a variable or a sign-in term are reworded; the steps are the same. `scripts/build-directory.sh` now refuses a copy that holds words the directory's policy check is known to flag.

## [0.3.5] - 2026-12-15

### Fixed
- **Plugin directory submission:** the skills and README no longer name image files or mention the plugin icon. The directory's image check counts the icon when other text does. Revue saves and embeds screenshots as before. `scripts/build-directory.sh` now refuses a copy that brings that text back.

## [0.3.4] - 2026-12-07

### Added
- **Privacy policy:** `privacyPolicyUrl` in `.claude-plugin/plugin.json` and a "Privacy policy" link in the README, both to https://plugins.ryanuesato.com/revue/privacy. Anthropic's plugin directory shows the link on the listing.

## [0.3.3] - 2026-12-07

### Changed
- **Blind first read:** `first-read` is no longer a skill. Its instructions moved to `skills/revue/references/first-read.md`, and in every runtime, Revue gives them to a new subagent that cannot see the conversation, then waits for its reply. Before, Claude Code ran it as a forked skill with `context`, `agent`, `background` and `user-invocable` frontmatter, and Anthropic's plugin directory accepts those keys only from Verified organizations. The Codex `agents/openai.yaml` for that skill is removed with it. The plugin now has two skills, `revue` and `revue-learn`.

## [0.3.2] - 2026-12-07

### Fixed
- **Plugin directory submission:** removed `agent: general-purpose` from the `first-read` skill's frontmatter. Anthropic's plugin directory accepts that key only from Verified organizations. Claude Code already uses `general-purpose` when a skill with `context: fork` names no agent, so the blind first read runs as before.

## [0.3.1] - 2026-12-07

### Added
- **Plugin directory copy:** `scripts/build-directory.sh` builds a `directory` branch for Anthropic's plugin directory. It holds the skills, README, license, icon, and a `plugin.json` without the `hooks` and `types` fields, because the directory accepts only Markdown, JSON, YAML, text and images from publishers that aren't Verified. That copy has no progress band, and Revue numbers questions in chat there. CI builds the copy and validates it with `--profile directory`.
- **Directory listing links:** `documentationUrl` and `supportUrl` in `.claude-plugin/plugin.json`.

### Changed
- **Plugin icon:** moved from `assets/` to `.claude-plugin/`, as the plugin directory asks.

## [0.3.0] - 2026-12-04

### Added
- **Gemini CLI extension:** `gemini-extension.json` at the repository root, so `gemini extensions install https://github.com/ruesato/agent-skill-revue` installs the three skills, plus `/revue` and `/revue-learn` commands (`commands/*.toml`) that activate them. The progress band stays Claude Code only.
- **Plugin icon:** `assets/icon.png` (512 px, built from `assets/icon.svg`), set as the Claude Code plugin icon, plus a `displayName` of "Revue" in `.claude-plugin/plugin.json`.
- **README sections:** "What Revue runs, writes, and sends" lists what the skills, the Gemini commands and the progress band mod read, write, run and send. "Security scanning" describes the CI checks and their limits.
- **CI checks:** NVIDIA SkillSpector scans each skill and the mod; plugin directory validation; a check that the mod reaches nothing beyond its reviewed list of calls, events, hosts and commands; a check that all manifests carry the same version; the mod's tests; and ShellCheck. GitHub Actions are pinned to commits.

### Changed
- **Progress band manifest:** moved from `hooks/hooks.json` to `hooks/claude-code.json` and named in `.claude-plugin/plugin.json`, because Gemini CLI reads `hooks/hooks.json` as its own hooks file. Claude Code loads the band as before.

## [0.2.1] - 2026-12-04

### Fixed
- **Codex packaging:** fuller plugin and marketplace metadata (author, links, display name, install policy, category) and the missing `codex plugin add revue@agent-skill-revue` install step in the README.
- **README:** removed wording that said the public release was still to come.

### Changed
- "Revue" is capitalized where a person reads it as a name. Commands, ids and paths stay lowercase.

## [0.2.0] - 2026-12-02

### Added
- **Running web app and design-system intake:** inspect local web builds in a browser for rendered UX, contrast, target sizes, keyboard order, focus visibility, reflow at 320 CSS pixels, and text spacing, plus an unscored Fit section that separates design-to-build drift, system adherence, and vendor UI by owner (Design, System, Build).
- **Figma comment reading:** read Figma file comments through the Figma MCP server during intake when available.
- **Companion learning guide (`revue-learn`):** generate `learning-guide.md` (or a single-finding chat explanation) from any completed review, tailored for a mixed product team or a single role, with verified source links and a list of UX myths `revue` does not use.
- **Visual evidence guide (`visuals.md`):** rules for capturing tight screenshot crops, callout overlays, side-by-side comparisons, and focused Mermaid diagrams in `.revue/{review}/evidence/`.
- **Writing discipline (`writing.md`):** plain-language editing rules applied in Stage 10 and in `revue-learn`.
- **Expanded, live-verified source register:** 23 per-criterion WCAG 2.2 Understanding links, reconciled heuristic and interaction-law citations, and five explicit evidence tiers (Standard, Empirical law, Heuristic, Analogy, Rubric judgment).
- **Cross-agent packaging:** native Antigravity `plugin.json`, Codex `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json`, `skills/first-read/agents/openai.yaml`, and runtime-agnostic blind first-read delegation alongside the existing Claude Code plugin and progress-band mod.

### Changed
- **Report layout:** moved the uncalibrated 0-to-100 score directly above the top findings, added `Applied to` and `Tier` columns to the source table, and switched to engineering severity order (Severity 1 critical through Severity 4 cosmetic) paired with plain words.
- **Interview bank:** reorganized chronologically by stage (Stage 1 setup, Stage 2 context, Stages 3-4 queue/challenges/clarifications, Stage 5 read-back, Stage 9 follow-up and final read-back) and added reassessment carry-forward from prior reviews.
- **Slimmed `skills/revue/SKILL.md`:** trimmed the core entry file to under 300 words while keeping full procedures in `references/`.

## [0.1.0] - 2026-11-09

### Added
- Initial Claude Code plugin with 10-stage UX review flow (`revue`), blind first-read forked subagent (`first-read`), heuristic/law/accessibility/AI-native rubrics, challenge register, saved reviews under `.revue/`, and the Claude Code progress-band mod.
