# Revue

Revue is a UX review skill for designers, engineers, and product teams who want a structured critique of a design or a running web app. It packages for Claude Code, Google Antigravity, OpenAI Codex, and Gemini CLI.

## Install

### Claude Code

Revue is distributed through [ruesato/plugins](https://github.com/ruesato/plugins):

```text
/plugin marketplace add ruesato/plugins
/plugin install revue@ruesato-plugins
```

If GitHub SSH keys are not configured on your machine, add the marketplace over HTTPS instead:

```text
/plugin marketplace add https://github.com/ruesato/plugins.git
/plugin install revue@ruesato-plugins
```

You can also run it directly from a local clone:

```bash
claude --plugin-dir ./agent-skill-revue
```

### Google Antigravity

Install as a native Antigravity plugin with the Antigravity CLI:

```bash
agy plugin install https://github.com/ruesato/agent-skill-revue.git
```

Or clone it directly into your global Antigravity plugins folder (works in the Antigravity app and IDE without the CLI):

```bash
git clone https://github.com/ruesato/agent-skill-revue.git ~/.gemini/config/plugins/revue
```

### OpenAI Codex

Install the skill bundle with `skills.sh` (add `-g` to install globally):

```bash
npx skills add ruesato/agent-skill-revue --agent codex
```

Or add the repository as a Codex plugin marketplace and install the plugin:

```bash
codex plugin marketplace add ruesato/agent-skill-revue
codex plugin add revue@agent-skill-revue
```

### Gemini CLI

Install it as a Gemini CLI extension, then restart Gemini CLI:

```bash
gemini extensions install https://github.com/ruesato/agent-skill-revue
```

The extension adds the two skills and two commands. `/revue` starts a review, and `/revue-learn` writes a learning guide from a finished one. Gemini can also activate the skills on its own when a request matches them. The progress band is Claude Code only, so Revue numbers its questions in chat instead. The extension brings no MCP servers. To review Figma files or a running app, connect the Figma MCP server and a browser MCP server in your Gemini CLI settings.

### Other Agent Skills clients

```bash
npx skills add ruesato/agent-skill-revue
```

Install both skills in this repository together (`revue` and `revue-learn`). `revue-learn` links to reference files inside `skills/revue/references/`. Installing via `skills.sh` includes the skills only and leaves out the Claude Code progress-band mod.

## What it reviews

Revue works from whatever you have on hand:

- **Designs:** Figma frames (including variables, annotations, component descriptions, and comments through the Figma Model Context Protocol, or MCP, server) and exported screenshots.
- **Running web apps:** local web builds inspected through a browser tool for rendered UX, contrast, target sizes, keyboard order, focus visibility, reflow at 320 CSS pixels, and text spacing.
- **Context and systems:** product briefs, design token files, component guidelines, and motion rules.

Revue checks rendered UX only. It does not build UI or review code quality, and it does not edit the app repository it inspects.

## How a review works

1. **Intake and context.** You share your sources and answer a short set of context questions (users, top tasks, environment, stakes, and what is still unfinished or locked). If a product brief exists, Revue reads it first and asks only what changed or is missing.
2. **Blind first read.** Before looking at the problems you expect to find, Revue runs an isolated first read of the sources so your expectations do not steer the initial sweep. In Claude Code this launches a forked subagent automatically; in Codex and Antigravity it delegates to a fresh isolated subagent. That extra pass counts toward your usage.
3. **Focused interview.** Revue asks one or two questions at a time in themed groups, covering contradictions first, then goal and decision challenges, then questions that lift unscored criteria. The total count can change as the review uncovers new threads.
4. **Evaluation and report.** After you confirm a read-back of the context and differing views, Revue scores the product against heuristics, interaction laws, and measurable Web Content Accessibility Guidelines (WCAG 2.2) checks. An optional AI-native module turns on when the product generates, recommends, acts for the user, or classifies people with a model.

## What you get

- **Plain-language report (`report.md`).** Leads with an uncalibrated 0-to-100 score (with a confidence range and coverage percentage) directly above the top findings, followed by challenges, a full findings table, dimension scores, and a source table with evidence tiers. Findings use engineering severity order (Severity 1 critical through Severity 4 cosmetic), always paired with plain words.
- **Design-to-build and system Fit.** When a running web app or design system is in scope, Revue adds an unscored Fit section that separates design-against-build drift, system adherence, and third-party vendor UI into backlogs by owner (Design, System, Build).
- **Visual evidence (`evidence/`).** Tight screenshot crops, callouts, side-by-side comparisons, and focused diagrams saved beside the report with relative paths.
- **Companion learning guide (`revue-learn`).** After a review finishes, run `revue-learn` (`/revue:revue-learn` in Claude Code, `$revue-learn` in Codex, or ask for a learning guide in Antigravity) on any saved review folder to generate `learning-guide.md`. It groups the review's findings and passing decisions by UX concept for a mixed product team (or a single role or finding) with verified links and a short list of UX myths Revue does not use.

## Limits to keep in mind

- The score is uncalibrated. It rates design and build attributes from an expert-style review and does not measure real usability or predict user-testing outcomes.
- One AI model runs every pass, so the passes are not independent reviewers.
- Live browser checks use built-in browser evaluation and manual sign-in by default. Automated checks plus a keyboard walk cap structural accessibility at 3 out of 4; a 4 still requires real screen-reader testing.

## Saved reviews and reassessing builds

Revue saves each review inside `.revue/{review}/` in your working directory (`state.md`, `context.md`, `answers.md`, `register.md`, `findings.md`, `report.md`, `evidence/`, and optional `learning-guide.md`), so you can resume an interrupted review in a new session. A `.gitignore` file inside `.revue/` keeps client material and answers out of git.

When a completed design review is later reassessed against a running build, Revue creates a new folder (for example `.revue/{review}-build/`) that imports the prior context and checklist without overwriting the earlier baseline.

## Progress band (Claude Code)

In Claude Code, the plugin includes a [Claude Code mod](https://code.claude.com/docs/en/plugins/mods/overview) that draws a progress band above the prompt while a review is running. It shows the stage out of ten, whether a question is waiting for you, how many questions are answered, remaining, and parked, and the current group. In Antigravity, Codex, and Claude Code sessions where the band is not drawn, Revue numbers questions in chat instead ("Question 5 of 12").

- A finished review dims the band, turns the bar muted green, and adds a checkmark (a filled circle in the desktop app, `✔` elsewhere). It stays until you run `/clear`, hide it, or start another review.
- `/revue-progress` hides or shows the band, and the choice is remembered.
- The band reads only `state.md`. A review run without saving has no band.
- Mods require Claude Code 2.1.287 or later in the terminal, or 2.1.286 or later in the desktop app.
- The copy in Anthropic's plugin directory has no progress band, because the directory accepts only Markdown, JSON, YAML, text and images from this publisher. Revue numbers questions in chat there. Install from the marketplace above to get the band.

## What Revue runs, writes, and sends

[Privacy policy](https://plugins.ryanuesato.com/revue/privacy): Revue sends nothing to its developer. The policy and this section describe the same behavior.

The skills are instructions only. They bundle no scripts, binaries, or packages, and Revue runs no server and collects no telemetry. When the agent follows them, it does the following:

- **Reads the sources you name.** Figma files come through your own Figma MCP server connection. Screenshots, briefs, and design system files are read from the paths you give.
- **Downloads Figma screenshots.** The Figma MCP server returns short-lived image links. The agent downloads them with `curl` into its scratch folder and copies the frames it needs into the review's `evidence/` folder.
- **Drives a browser against your running app.** It opens the local or test URL you give it through a browser tool. You complete any sign-up, sign-in, CAPTCHA, or verification code, and the agent does not read, type, or log secrets.
- **Writes only inside `.revue/`.** Each review lives in `.revue/{review}/` in your working directory, and `.revue/.gitignore` keeps it out of git. Revue does not edit the app repository it inspects.
- **Uses bundled links.** Citations come from the source register and criteria files in `skills/revue/references/`, and `revue-learn` tells the agent to copy links from there and not to fetch the web.
- **Gemini CLI commands.** `commands/revue.toml` and `commands/revue-learn.toml` are prompts that tell Gemini to activate the matching skill. They run no shell commands.
- **Runs a blind first read.** A subagent reads the same sources without your conversation, asks nothing, and writes no files.

Nothing goes anywhere beyond your agent's model provider and the tools you connect (the Figma MCP server and a browser tool).

The progress band mod runs inside Claude Code through its mod interface. It does the following:

- Lists, checks the save time of, and reads `.revue/*/state.md` in the working directory.
- Saves one setting, whether the band is hidden.
- Registers the `/revue-progress` command.
- After a tool call saves the review, adds a one-line note telling Claude whether to number questions in chat.

It runs no shell commands, makes no network requests, and reads no environment variables. CI checks that list on every change (see Security scanning).

## Repository layout and tests

- `skills/revue/` holds the main review skill and its reference documents.
- `skills/revue/references/first-read.md` holds the instructions for the blind first read. In every runtime, Revue gives them to a new subagent that cannot see the conversation.
- `skills/revue-learn/` holds the `revue-learn` companion skill.
- `hooks/` holds the Claude Code progress-band mod and its tests. Its manifest is `hooks/claude-code.json`, not `hooks/hooks.json`, because Gemini CLI reads `hooks/hooks.json` as its own hooks file.
- `plugin.json`, `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json`, and `gemini-extension.json` hold runtime manifests for Antigravity, Claude Code, Codex, and Gemini CLI.
- `commands/` holds the Gemini CLI slash commands.
- `.claude-plugin/` also holds the mod's type definitions in `types/`.
- `scripts/` and `.github/workflows/` hold the CI checks below, plus `scripts/build-directory.sh`, which builds the `directory` branch that Anthropic's plugin directory follows. That branch is built from the skills, a shorter README in `scripts/directory/`, the license, and a `plugin.json` without the `hooks` and `types` fields. Revue never runs these scripts during a review.

Run the Claude Code mod tests with `claude plugin test .`.

## Security scanning

CI runs these checks on every pull request and push to `main`, and a ruleset on `main` requires them to pass before a merge. Each GitHub Action is pinned to a commit.

- **Plugin directory validation.** `claude plugin validate . --profile directory`, with Claude Code pinned to 2.1.337, fails when one of its checks finds something Anthropic's plugin directory would refuse. It leaves out `--strict`, which also fails on a warning about the root `CLAUDE.md` (this repo's agent notes). The directory runs a safety scan, a policy review, and its own rules for mods that this command does not.
- **What the mod can reach.** `scripts/check-mod-surface.sh` compares the validator's list of what the mod uses (engine calls, events, environment variables, network hosts, registered commands, telemetry) with the reviewed list in `scripts/mod-surface.json`. Any addition fails the build until someone reviews it and updates this README.
- **Mod tests.** `claude plugin test .` runs the progress band's tests.
- **Directory copy.** `scripts/build-directory.sh` builds the copy for Anthropic's plugin directory, fails on any file the directory would refuse or wording its policy check flags, and the same pinned Claude Code validates that copy with `--profile directory`.
- **[NVIDIA SkillSpector](https://github.com/NVIDIA/SkillSpector)** (v2.13.9, pinned by commit) scans each skill and `hooks/`. The build fails on any finding the baseline does not suppress.
- **ShellCheck** lints `scripts/*.sh`.

Run the scan locally:

```bash
uv tool install git+https://github.com/NVIDIA/skillspector.git@9af01233e8f77a83c230829787e243e56d5c24e7
bash scripts/scan-plugin.sh                 # every skill, then hooks/
bash scripts/scan-plugin.sh skills/revue    # one target
```

Reviewed false positives are suppressed in `.skillspector-baseline.yaml`, each with a written reason. Never suppress a finding you have not understood. Suppressions are fingerprints tied to the source text and the scanner version. Editing the excused text or bumping the pinned SkillSpector version brings the finding back for review.

The checks have limits:

- SkillSpector parses only part of the mod. It cannot fully resolve a command-string expression in `register.tsx` and in each test file, so it rates `hooks/` coverage as partial, with no findings. The mod surface check covers that gap.
- The LLM stage runs only when an `ANTHROPIC_API_KEY` secret is set. Without it the scan is static only, and the script prints and records which mode ran. The baseline is calibrated for static only.
- Static scanners give a signal, not a security boundary. The skills stay instructions only, and the list above describes everything they do.

## Status

`v0.3.1` is packaged for Claude Code, Google Antigravity, OpenAI Codex, and Gemini CLI. `v0.2.0` was tested end to end on static designs and a live local web app with a design system.
