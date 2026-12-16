# Revue

Revue is a UX review skill for designers, engineers, and product teams who want a structured critique of a design or a running web app.

[Privacy policy](https://plugins.ryanuesato.com/revue/privacy): Revue sends nothing to its developer. The policy and the section below describe the same behavior.

## What it reviews

Revue works from whatever you have on hand:

- **Designs:** Figma frames (including variables, annotations, component descriptions, and comments through the Figma Model Context Protocol, or MCP, server) and exported screenshots.
- **Running web apps:** local web builds inspected through a browser tool for rendered UX, contrast, target sizes, keyboard order, focus visibility, reflow at 320 CSS pixels, and text spacing.
- **Context and systems:** product briefs, design token files, component guidelines, and motion rules.

Revue checks rendered UX only. It does not build UI or review code quality, and it does not edit the app repository it inspects.

## Usage

Run `/revue:revue` and share your sources, or ask for a UX review in your own words. When a review is finished, `/revue:revue-learn` writes a learning guide from it.

## How a review works

1. **Intake and context.** You share your sources and answer a short set of context questions (users, top tasks, environment, stakes, and what is still unfinished or locked). If a product brief exists, Revue reads it first and asks only what changed or is missing.
2. **Blind first read.** Before looking at the problems you expect to find, Revue asks a new subagent to read the sources, so your expectations do not steer the first sweep. That extra pass counts toward your usage.
3. **Focused interview.** Revue asks one or two questions at a time in themed groups, covering contradictions first, then goal and decision challenges, then questions that lift unscored criteria. It numbers the questions in chat.
4. **Evaluation and report.** After you confirm a read-back of the context and differing views, Revue scores the product against heuristics, interaction laws, and measurable Web Content Accessibility Guidelines (WCAG 2.2) checks. An optional AI-native module turns on when the product generates, recommends, acts for the user, or classifies people with a model.

## What you get

- **Plain-language report (`report.md`).** Leads with an uncalibrated 0-to-100 score (with a confidence range and coverage percentage) directly above the top findings, followed by challenges, a full findings table, dimension scores, and a source table with evidence tiers. Severity runs from 1 (critical) to 4 (cosmetic), always paired with plain words.
- **Design-to-build and system Fit.** When a running web app or design system is in scope, Revue adds an unscored Fit section that separates design-against-build drift, system adherence, and third-party vendor UI into backlogs by owner (Design, System, Build).
- **Visual evidence (`evidence/`).** Tight screenshot crops, callouts, side-by-side comparisons, and focused diagrams saved beside the report.
- **Companion learning guide.** `revue-learn` groups a review's findings and passing decisions by UX concept, with verified links.

## Limits to keep in mind

- The score is uncalibrated. It rates design and build attributes from an expert-style review and does not measure real usability or predict user-testing outcomes.
- One AI model runs every pass, so the passes are not independent reviewers.
- Live browser checks use built-in browser evaluation and manual sign-in by default. Automated checks plus a keyboard walk cap structural accessibility at 3 out of 4; a 4 still requires real screen-reader testing.

## Saved reviews

Revue saves each review inside `.revue/{review}/` in your working directory, so you can resume an interrupted review in a new session. A `.gitignore` file inside `.revue/` keeps client material and answers out of git. When you later reassess a design review against a running build, Revue creates a new folder and leaves the earlier one as it was.

## What Revue runs, writes, and sends

This copy of Revue is two skills: `revue` and `revue-learn`. They are written instructions the agent follows. There are no programs, nothing runs when the plugin loads, and Revue runs no server and collects no telemetry. When the agent follows them, it does the following:

- **Reads the sources you name.** Figma files come through your own Figma MCP server connection. Screenshots, briefs, and design system files are read from the paths you give.
- **Downloads Figma screenshots.** The Figma MCP server returns short-lived image links. The agent downloads them into its scratch folder and copies the frames it needs into the review's `evidence/` folder.
- **Drives a browser against your running app.** It opens the local or test URL you give it through a browser tool. You complete any sign-up, sign-in, CAPTCHA, or verification code, and the agent does not read, type, or log secrets.
- **Writes only inside `.revue/`.** Each review lives in `.revue/{review}/` in your working directory. Revue does not edit the app repository it inspects.
- **Uses bundled links.** Citations come from the source register and criteria files that ship with the skills.
- **Runs a blind first read.** A subagent reads the same sources without your conversation, asks nothing, and writes no files.

Nothing goes anywhere beyond your agent's model provider and the tools you connect (the Figma MCP server and a browser tool).

## More

The full Revue project, with versions for other agents and a progress band for Claude Code, is at [github.com/ruesato/agent-skill-revue](https://github.com/ruesato/agent-skill-revue).

## License

MIT
