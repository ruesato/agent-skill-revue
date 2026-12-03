# revue

`revue` is a UX review skill for designers, engineers, and product teams who want a structured critique of a design or a running web app. It runs as a Claude Code plugin today, with packaging for OpenAI Codex and Google Antigravity in progress.

## What it reviews

`revue` works from whatever you have on hand:

- **Designs:** Figma frames (including variables, annotations, component descriptions, and comments through the Figma Model Context Protocol, or MCP, server) and exported screenshots.
- **Running web apps:** local web builds inspected through a browser tool for rendered UX, contrast, target sizes, keyboard order, focus visibility, reflow at 320 CSS pixels, and text spacing.
- **Context and systems:** product briefs, design token files, component guidelines, and motion rules.

`revue` checks rendered UX only. It does not build UI or review code quality, and it does not edit the app repository it inspects.

## How a review works

1. **Intake and context.** You share your sources and answer a short set of context questions (users, top tasks, environment, stakes, and what is still unfinished or locked). If a product brief exists, `revue` reads it first and asks only what changed or is missing.
2. **Blind first read.** Before looking at the problems you expect to find, `revue` runs an isolated first read of the sources so your expectations do not steer the initial sweep. In Claude Code this launches a separate subagent automatically and counts toward your usage.
3. **Focused interview.** `revue` asks one or two questions at a time in themed groups, covering contradictions first, then goal and decision challenges, then questions that lift unscored criteria. The total count can change as the review uncovers new threads.
4. **Evaluation and report.** After you confirm a read-back of the context and differing views, `revue` scores the product against heuristics, interaction laws, and measurable accessibility criteria. An optional AI-native module turns on when the product generates, recommends, acts for the user, or classifies people with a model.

## What you get

- **Plain-language report (`report.md`).** Leads with an uncalibrated 0-to-100 score (with a confidence range and coverage percentage) directly above the top findings, followed by challenges, a full findings table, dimension scores, and a source table with evidence tiers. Findings use engineering severity order (Severity 1 critical through Severity 4 cosmetic), always paired with plain words.
- **Design-to-build and system Fit.** When a running web app or design system is in scope, `revue` adds an unscored Fit section that separates design-against-build drift, system adherence, and third-party vendor UI into backlogs by owner (Design, System, Build).
- **Visual evidence (`evidence/`).** Tight screenshot crops, callouts, side-by-side comparisons, and focused diagrams saved beside the report with relative paths.
- **Companion learning guide (`/revue:learn`).** After a review finishes, you can run `/revue:learn` on any saved review folder to generate `learning-guide.md`. It groups the review's findings and passing decisions by UX concept for a mixed product team (or a single role or finding) with verified links and a short list of UX myths `revue` does not use.

## Limits to keep in mind

- The score is uncalibrated. It rates design and build attributes from an expert-style review and does not measure real usability or predict user-testing outcomes.
- One AI model runs every pass, so the passes are not independent reviewers.
- Live browser checks use built-in browser evaluation and manual sign-in by default. Automated checks plus a keyboard walk cap structural accessibility at 3 out of 4; a 4 still requires real screen-reader testing.

## Saved reviews and reassessing builds

`revue` saves each review inside `.revue/{review}/` in your working directory (`state.md`, `context.md`, `answers.md`, `register.md`, `findings.md`, `report.md`, `evidence/`, and optional `learning-guide.md`), so you can resume an interrupted review in a new session. A `.gitignore` file inside `.revue/` keeps client material and answers out of git.

When a completed design review is later reassessed against a running build, `revue` creates a new folder (for example `.revue/{review}-build/`) that imports the prior context and checklist without overwriting the earlier baseline.

## Progress band (Claude Code)

In Claude Code, the plugin includes a [Claude Code mod](https://code.claude.com/docs/en/plugins/mods/overview) that draws a progress band above the prompt while a review is running. It shows the stage out of ten, whether a question is waiting for you, how many questions are answered, remaining, and parked, and the current group. Where the band is not drawn (or in runtimes without the mod), `revue` numbers questions in chat instead ("Question 5 of 12").

- A finished review dims the band, turns the bar muted green, and adds a checkmark (a filled circle in the desktop app, `✔` elsewhere). It stays until you run `/clear`, hide it, or start another review.
- `/revue-progress` hides or shows the band, and the choice is remembered.
- The band reads only `state.md`. A review run without saving has no band.
- Mods require Claude Code 2.1.287 or later in the terminal, or 2.1.286 or later in the desktop app.

## Repository layout and tests

- `skills/revue/` holds the main review skill and its reference documents.
- `skills/first-read/` holds the blind first-read subagent skill.
- `skills/learn/` holds the `/revue:learn` companion skill.
- `hooks/` holds the Claude Code progress-band mod and its tests.

Run the mod tests with `claude plugin test .`.

## Status

`v0.2.0` is tested end to end on both static designs and a live local web app with a design system. Next up: cross-agent packaging for Claude Code, OpenAI Codex, and Google Antigravity before public release.
