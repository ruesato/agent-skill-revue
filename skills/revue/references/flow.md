# Flow

Stage detail for `SKILL.md`. Completion criteria live in `SKILL.md`, not here.

## 1. Intake
First look for a saved review to resume (or a completed design-only review to reassess against a build), and save from here on ([saved-review.md](saved-review.md)).

Identify the sources: Figma (or Paper), screenshots, doc, a running web app, and any design or motion system. Note whether a product brief exists. Decide whether the product has AI behavior: model output that generates, recommends, acts, or classifies. Ask the frame scale when the source is screenshots.

- Read Figma through the Figma MCP when available ([figma-intake.md](figma-intake.md)). Without it, ask for exported frames and treat them as screenshots.
- When a running web app is in scope, follow [code-intake.md](code-intake.md): confirm relationship mode (implements design, current baseline, or build only), local-only safety, backend/analytics exposure, pinned metadata, and complete any Rung 0 manual sign-in before stage 3. Without a browser tool, ask for 1x screenshots with widths.

## 2. Context
- **No brief:** goals interview, at most 7 questions sent together (goals section of [interview-bank.md](interview-bank.md)).
- **Brief exists:** 1-2 confirmation questions sent together: what is still true, and what the user wants reviewed.
- **Reassessing a completed review:** pre-fill from the prior `context.md` and ask the user to confirm what still holds.

The card is complete when every field is filled or marked "ask in stage 4". The context-of-use card holds: users, goals, top tasks, environment, success, platform and risk, and what the user wants reviewed.

Keep the review focus, expected problems and anything the user said about how good the design is out of the first read in stage 3. Enter them in the challenge register ([challenge.md](challenge.md)) as hypotheses once that read is back. Focus sets the order of work; the sweep still covers every screen and flow.

## 3. Inventory
**First read, blind.** Before reading the sources for the inventory, run the blind first read in an isolated subagent that cannot see this conversation. In Claude Code (which supports forked skills), call the Skill tool with `revue:first-read`; in runtimes without forked skills (such as Codex or Antigravity), launch a fresh isolated subagent using the instructions in `../../first-read/SKILL.md`. The forked read can run in the background, so wait for its reply before the skim below starts. Pass only the source paths or links (including any already-running local URL from stage 1), the brief, and the text of `context.md` (users, goals, tasks, environment, platform, risk). Pass nothing the user said about the review focus, expected problems, or their view of the design, and never pass `answers.md`. Merge the user's focus and expected problems into the register when it returns. Only if subagent delegation is unavailable or fails, run the read yourself and write "first read not blind" in the report.

List the flows from a first skim of every source, and rank them: top tasks first. Then work flow by flow. For each flow:
- Read its screens and states; list its components, annotations, component descriptions and comments (for Figma, [figma-intake.md](figma-intake.md)). When a running web app is present, run the budgeted driven walk in the main session ([code-intake.md](code-intake.md)), recording each planned state as reached or not reached, checking any "Check when built" items imported from a prior review, and saving local screenshots in `.revue/{review}/evidence/`.
- Record the evidence class per criterion from the source types present (conventions in [rubric.md](rubric.md); per-criterion classes in the criteria files).
- Write each concern as a hypothesis framed as a question: "I see X, which would be a problem if Y." Add register entries for it ([challenge.md](challenge.md)), including any design-against-build drift or baseline-against-redesign omissions ([system-fit.md](system-fit.md)).
- Queue its questions as one group and ask them as stage 4 does before starting the next flow. A contradiction this flow surfaces is asked here; one that spans flows waits for stage 4. A flow with nothing to ask moves on at once. A source with one flow is one pass.

After the last flow, read the sources for each challenge group still without an entry, steelman each key decision, and run the pre-mortem. Re-ask each question parked in stage 3 once before stage 4 starts. Record every contradiction (brief against design, design against build, answer against build) under Conflicts. Assign no scores.

## 4. Clarify
The cross-flow pass: ask what only the whole design shows, and finish what the flows left in the queue. Before closing stage 4, verify that every field marked "ask in stage 4" on the context card entered the queue and was asked. One or two questions per turn from the queue, in themed groups ([interview-bank.md](interview-bank.md) section A). Contradictions first, including screen against screen, flow against flow, design against build, and answer against design or build. Then challenge questions for the top-ranked entries ([challenge.md](challenge.md)): goals, people, framing, consequences and the pre-mortem, which no single flow answers, plus CH11 on any deliberate-looking drift or redesign omission. Then the questions that would lift a criterion from "not assessable" or "capped at 2" to observed, ordered by importance times evidence gap. State each concern and ask openly. Keep asking challenge questions while the next entry passes the materiality test and answers stay substantive (section D); the stop rule carries across flows. Park a question the user answers "later", and re-ask each parked question once before stage 4 is done. Set each register entry's status from the answer.

## 5. Read-back
Play back your understanding of the product, users, and top tasks. Say where your read differs from the user's answers or the sources, and which assumption in your read you are least sure of. Update the evidence classes and re-open any hypothesis an answer touched.

## 6. Heuristic evaluation
Criteria: [criteria-heuristic.md](criteria-heuristic.md). Two passes: a heuristic sweep (Nielsen's ten heuristics and the ISO 9241-110 categories, in your own words), then a cognitive walkthrough of each key task. Add persona passes when the context card shows high stakes or several distinct user groups. Triage structural accessibility inside both passes. Add register entries for conflicts, states and consequences the passes surface. Merge the passes. Rate each finding's severity from frequency, impact, and persistence, with a written rationale. When the AI module is on, score its criteria here ([ai-module.md](ai-module.md)).

## 7. Laws and guidelines
Criteria: [criteria-laws.md](criteria-laws.md). Apply the L criteria. Cite laws as explanations inside observable findings.

## 8. Measurable checks
Criteria: [criteria-measurable.md](criteria-measurable.md). Apply the M criteria: contrast, target size, typography, reflow, and the rest. When a running web app is in scope, run the zero-dependency browser checks in [code-intake.md](code-intake.md) (computed contrast, bounding-box hit areas, keyboard and focus-obscured walk, 320 px reflow and text-spacing overrides, active animations, lab timings labelled "lab" with M06 kept unscored) and compile the Fit block ([system-fit.md](system-fit.md)). Mark a result provisional for any screen or flow where stage 6 found a Severity 1-2 (critical or major) structural problem, and say what would trigger a re-check.

## 9. Follow-up
Ask about remaining capped criteria, pass disagreements of two or more severity levels, and provisional items. Ask where any existing outcome metrics came from before using them (outcome-evidence section of [interview-bank.md](interview-bank.md)). Re-ask each question parked in this stage once before the read-back. Ask each stakes-3 register entry that stage 4 left unasked once; an entry answered "not known" stays unresolved and is not re-asked. Close the register: each entry holds, became a finding, stands as a pushback, was decided on purpose, is unresolved, or was dropped because the answer removed the stake. Re-score what the answers affect, then read back the top findings.

## 10. Report
Follow [report-template.md](report-template.md) and [scoring.md](scoring.md). Use plain words instead of abbreviations throughout the report, leading with the overall score directly above Top findings. Report the closed register in the Challenges section, drift and system adherence in the unscored Fit block (when applicable), walk coverage and pinned build metadata when a build was tested, and a "Check when built" list when no build was reviewed. Show the score with its confidence range and the "uncalibrated" label. Before saving `report.md`, run the final edit pass in [writing.md](writing.md). After delivering the report, offer the `revue-learn` skill (`/revue:revue-learn` in Claude Code, `$revue-learn` in Codex) if the user wants a companion learning guide explaining the UX principles behind the findings (mixed product team by default, or focused on a role or single finding). If you started a local server or signed into a test account, offer to stop the server, sign out and remove any throwaway session state.
