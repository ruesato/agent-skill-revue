# Report template

Fill the sections in this order. Replace every `{placeholder}`. If a section's condition is false, keep its heading and write one line saying why. Rules for every number are in [scoring.md](scoring.md). Rules for the Fit block are in [system-fit.md](system-fit.md). Rules for screenshots, comparisons, and diagrams are in [visuals.md](visuals.md).

**Reading level and plain words.** Write the whole report in plain words for the design and engineering team — **no cryptic abbreviations**. Spell out "Finding 1" and "Challenge 5" instead of `F1` and `C5`, full criterion and dimension names instead of `H01` and `TF`, plain evidence words ("Seen in frames", "Seen in build", "Seen in both", "Your answer", "Stated, not drawn") instead of `O / O~ / U / Ud / I`, plain impact words ("Most users; blocks or harms; every time") instead of `F / I / P`, and plain pass names ("principles check", "walkthrough", "persona pass") instead of `A / B / C`. Always pair numeric severity with its plain-word level (`Severity 1, critical`, `Severity 2, major`, `Severity 3, minor`, `Severity 4, cosmetic`) so the engineering order (1 is worst) is unmistakable. Define any term of art on first use. In Top findings and Challenges, lead with what people see and what it costs them; put trailing references in parentheses at the end. Follow [writing.md](writing.md) and run its final edit pass before saving `report.md`.

```markdown
# User experience review: {design or app name}
{date} · Sources: {Figma frames / screenshots (scale {n}x) / running web app (commit {hash}) / design system / product brief / interview answers}

## 1. Scope
- Reviewed: {screens, flows, states}
- Not reviewed: {out-of-scope flows, screens or widths}
- Context: {who uses it, what they came to do, where, and what is at stake; focus requested}
- Passes: {the review methods in plain words, with the tasks walked and any persona passes. Note that one AI model ran every pass, so they are not independent reviewers.}
- Build run (omit if no build): {relationship mode (implements design / current baseline / build only); commit {hash}; widths tested; data mode (fixtures vs. live); signed-out / signed-in states; browser engine (note single-engine limit if product targets more than one); states reached vs. not reached}

## 2. Overall score
**Uncalibrated.** This score rates design attributes from an expert-style review. It is not measured usability and has not been checked against user outcomes.

| Score | Range | Coverage | Confidence | Cap applied |
|---|---|---|---|---|
| {n} out of 100 (or "No headline number: coverage below 50%") | {low} to {high} | {n}% of the weighted criteria were scored | {Score and range / Provisional: reason / No headline number} | {Finding N (Severity 2, major, on a main task) limits the score to 74, or Finding N (Severity 1, critical) limits the score to 49, or none} |

Dimension weights: {dimension names and decimal weights}. Context multipliers: {confirmed context and multiplier, or none}.

Range note: {which unscored criteria were set to 2 and 4 to compute the range; note that the range does not cover problems the review missed.}

## 3. Top findings
1. {What the person sees and what it costs them}. Fix: {recommendation}. (Finding 1, Severity {1-4}, {critical / major / minor / cosmetic}{, disputed})
   *(When captured in `evidence/`, embed 1 tight crop directly beneath each top finding with descriptive alt text; see [visuals.md](visuals.md).)*
2. …
3. …

## 4. Challenges
{if nothing reached the report: "None: {why}."}
Your expected problems:
- **{expected problem}: {supported / deeper cause / not shown}.** {evidence}. ({Finding N, or none})
{or "None stated."}

First read: {blind — separate agent read sources without seeing your expectations, plus any contamination note; or "not blind" with the reason}.

**Pushbacks** (you answered; the concern stands. Up to 3)
- {What the design or build does, and what it risks for whom}. You said: {answer}. What would settle it: {…}. Basis: {plain-word basis}. (Challenge {n})

**Open questions** (no answer yet. Up to 5)
- {Question}. Why it matters: {who it affects, what it costs}. What would settle it: {…}. Basis: {plain-word basis}. (Challenge {n})

**Decisions that held up** (up to 3)
- {The decision, with its screen or element}: {what it protects against}. (Challenge {n})

**Decided on purpose** (you named who chose it and why; challenges with no finding behind them, no limit. A finding you marked decided stays in the Findings table with "Decided by {who}: {reason}")
- {The choice, with its screen or element}. Decided by {who}: {what they weighed}. (Challenge {n})

Also on the challenge list: {one-line summaries with trailing "(Challenge n)", or none}. At most two entries rest on reviewer judgment alone; none is scored.

## 5. Findings
How to read the table: severity follows engineering order, from Severity 1 (critical, must fix before release) through Severity 2 (major) and Severity 3 (minor) to Severity 4 (cosmetic). Evidence labels are plain words ("Seen in frames", "Seen in build", "Seen in both", "Your answer", "Stated, not drawn").

| Finding | Title | Scored on | Source and owner | Evidence | Who it affects, how badly, how often | Severity | Why this rating | Recommendation |
|---|---|---|---|---|---|---|---|---|
| Finding 1 | {…} | {full criterion name}; also relates to {tags} | {Design / Build / Both}; owner: {Design / System / Build / Vendor} | {plain evidence and screen/element} | {Most / Some / Rare}; {blocks or harms / slows / cosmetic}; {every time / once} | Severity {n}, {critical / major / minor / cosmetic} (principles check {n}, walkthrough {n}{; disputed}) | {One or two sentences linking factors and context; include "Decided by {who}: {reason}" or "User disagrees: {reason}" when applicable} | {Concrete change in one sentence} |

To verify (inferred, not scored):
- {Claim and what would confirm it}

## 6. Dimensions
Each dimension groups related criteria. Dimension scores run from 0 to 100; criterion scores run from 0 to 4 (4 no problems found, 3 cosmetic only, 2 minor, 1 major, 0 critical).

| Dimension | Score | Coverage | In the score? | Main findings |
|---|---|---|---|---|
| Task fit and efficiency | {n} | {n}% | {yes / no: low coverage} | {Finding N, …} |

Criterion scores:

| Criterion | Score | Note |
|---|---|---|
| {Full criterion name} | {0-4 / 2 (capped) / Not assessable / Not applicable} | {Short reason or finding links} |

## 7. Fit: design-to-build drift and system adherence
{if neither a built web app nor a design/motion system was in scope: "Not applicable: no running build or design/motion system in scope."}
Unscored — outside the overall UX score. Read by designers and developers. A deviation becomes a scored finding only when it harms users (linked below).

**Design against build (drift)** *(omit if build-only or design-only; add 2-column side-by-side image tables for key visual drift pairs when captured in `evidence/`)*

| Screen or flow | Kind | What differs | Direction | Owner | Status / finding link |
|---|---|---|---|---|---|
| {…} | {copy / layout / token / component / behavior / content / missing or added / state / responsive} | {…} | {build lags design / design lags build / both lag system / in current build, absent in new design / changed from current build} | {Design / System / Build} | {Open / Decided by {who}: {reason} / Finding N} |

States built but not drawn (design to-draw): {list, or none}. States drawn but not built: {list, or none}. Widths verified in build without frames: {list, or none}. Copy audit notes: {typos, inconsistent terms, leftover debug/placeholder text, or none}.

**System adherence (design and motion)** *(omit if no system supplied)*

| Surface or token | Source | Status | Observed vs. system | Owner | Note |
|---|---|---|---|---|---|
| {…} | {Design / Build / Both} | {Matched / Off-system / System gap / Not determinable / Vendor-owned (outside system)} | {…} | {Design / System / Build / Vendor} | {…} |

Motion system: {adherence summary, or "No motion system supplied — checked WCAG motion safety and reduced-motion behavior only."}

**Backlogs by owner**
- **Design:** {update stale frames, draw missing states/widths, resolve unintended omissions}
- **System:** {add missing tokens/patterns, fix token-level defects}
- **Build:** {align off-system surfaces and drift items, wire missing states}

## 8. Artificial intelligence features
{if off: "Not applicable: no artificial intelligence behavior found at intake."}
AI score {n} out of 100 (range {low} to {high}), coverage {n}%, caps {…}. Uncalibrated; separate from the overall score.

## 9. Requirements fit
{if no brief: "Not applicable: no brief."}

| Requirement | Status | Evidence | Note |
|---|---|---|---|
| {…} | {met / partial / missing / contradicted} | {screen or flow} | {…} |

Totals: {n} met · {n} partial · {n} missing · {n} contradicted.
Conflicts between requirements: {Challenge N summaries, or none}.

## 10. Outcome evidence
{or: "No user-outcome evidence yet. Collect first: {…}."}

| Metric | Value (number of people, confidence interval) | Who, and what they used | Collected | Quality grade | Note |
|---|---|---|---|---|---|
| {instrument} | {…} | {…} | {date} | {A / B / C} | {…} |

Measured outcomes are a different construct from the overall score and are not blended into it. Disagreements: {research question, or none}.

## 11. Not assessable
| Criterion | Status | Why | What would lift it |
|---|---|---|---|
| {Full criterion name} | {Not assessable / Inferred only / Capped at 2 / Capped at 3} | {…} | {question or evidence} |

Also not checked: {out-of-scope tasks, unreached states, missing widths, or unassessed brief items}.

**Check when built** *(include when no built web app was reviewed; omit when a build was reviewed)*
Come back and reassess when the first key flow is built, before launch, and after each phase. Starting a new review folder (for example `.revue/{name}-build/`) will import this checklist and your confirmed context without overwriting this baseline report.
- **Drift and assertions:** {key annotations, component descriptions and copy terms to verify}
- **States and edge cases:** {missing error, loading, empty, auth and interrupted states}
- **Measurements:** {contrast over imagery, real hit areas, line length and 320 px / 200% reflow}
- **Accessibility:** {keyboard tab order, focus visibility, Focus Not Obscured and screen-reader check}

## 12. Provisional results
| Result | Screen or flow | Because of | Re-check when |
|---|---|---|---|
| {Criterion, disputed finding, or lab timing labelled "lab"} | {…} | {Finding N, or lab-only timing} | {…} |

## 13. Revision comparison
{if first review: "Not applicable: first review."}

| Finding | Status | Evidence |
|---|---|---|
| {…} | {resolved / new / unchanged} | {…} |

No score comparison while the overall score is uncalibrated.

## 14. Validation
Run a moderated test with about five target users on {up to three top flagged flows}, with tasks {…}, watching for {Finding N, …}. Expert review finds only part of what user testing finds.

## 15. Sources
List every source behind a scored finding or applied threshold, using verified URLs from `source-register.md` or the criteria files.

| Source | Applied to | Tier | URL | Date (published / checked) |
|---|---|---|---|---|
| {name} | {Finding N, … / rubric method} | {Standard / Empirical law / Heuristic / Analogy / Rubric judgment} | {url} | {date} |
```

## Field definitions

| Field | Definition |
|---|---|
| Finding / Challenge | Spelled out as "Finding 1", "Challenge 5". Findings are ordered by severity (Severity 1 first), then frequency. A challenge that became a finding appears once, as the finding. |
| Scored on | The one criterion the finding is scored on (full name), plus related criterion tags. |
| Source and owner | Where observed (`Design`, `Build`, `Both`) and who owns the fix (`Design`, `System`, `Build`, or `Vendor` for embedded third-party UI). |
| Evidence | Plain-word evidence label and the specific screen, state or element. Challenges may also rest on reviewer judgment alone (report-only, never scored, at most two in a report). |
| Who it affects, how badly, how often | Frequency (rare / some / most), impact (cosmetic / slows / blocks or harms), persistence (once / repeated). |
| Severity | Merged severity on the 1-4 engineering scale (Severity 1 critical to Severity 4 cosmetic), always paired with its plain-word level, plus each pass's rating in plain words; "disputed" when passes differ by 2 or more. |
| Why this rating | One or two sentences linking the factors and context to the severity. |
| Recommendation | A concrete change in one sentence; laws may explain it but are never the finding. |
| Quality grade | Outcome-evidence quality, A/B/C. Never a SUS letter grade. |
| Source tier | Plain evidence strength for each cited source: Standard (e.g. WCAG 2.2 AA or legal bar), Empirical law (measured regularity with scope limits), Heuristic (established design guideline or method), Analogy (useful lens, never scored alone), or Rubric judgment (uncalibrated review band). |

## Top-findings example (invented)

1. The Submit button turns grey with no explanation when the receipt photo is missing, so people cannot tell what to fix. Fix: say what is missing beside the button. (Finding 1, Severity 2, major)
