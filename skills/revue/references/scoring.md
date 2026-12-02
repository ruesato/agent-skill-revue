# Scoring

**Uncalibrated.** No published source gives the numbers here. Those marked "design choice, uncalibrated" are ours and untested against user outcomes. Expert step ratings track measured outcomes only loosely (PURE: r ≈ 0.4-0.5 with task ease and questionnaire scores). The index describes design attributes. It is not measured usability, and it predicts no SUS or other outcome.

## 1. Evidence and missing evidence

| Class | Meaning | Score effect |
|---|---|---|
| O | Observed in the source | 0-4 |
| U | Answered by the user | 0-4 |
| O~ | Intent shown, behavior unconfirmed | At most 2 until O or U |
| Ud | Stated in a doc | U for context and goals; I for design behavior |
| I | Inferred only | Not scored; listed "to verify" |
| X | Not assessable | Not scored |

Hybrid rule:
1. **X, or I only:** excluded from the score, kept in the coverage denominator, listed with what would lift it. Undeterminable is X, never 0.
2. **Interview-dependent, unanswered:** scored, capped at 2 (design choice, uncalibrated).
3. **Observed negative:** a criterion with any observed finding (Severity 1-4) never scores above 3 (§2).
4. **Inferred negative:** an I finding alone never pulls a scored criterion below 3 (design choice, uncalibrated).

N/A (the criterion doesn't apply, e.g. no forms) is not X. Drop N/A criteria from both the score and the coverage count.

**When design and a running web build disagree.** Rendered behavior in a running web app counts as `O` (observed). When both design and build give `O` evidence and disagree:
- **Implements design mode:** the running build governs UX scoring (it reflects what users experience), and the mismatch goes to the unscored Fit block ([system-fit.md](system-fit.md)).
- **Current baseline mode** (build is current production, design is a proposed new version): score the design, and still log differences against the build in the Fit block so unintended omissions or regressions are caught.

Lab response timings measured on a running build are labelled **"lab"** and leave `M06` unscored (`X` without field data). Observable layout shift or visual jank that causes mis-clicks or disorientation still scores as a UX defect under `H03` or `H07`.

## 2. Findings and severity

A finding cites the screen or element, the source (`design`, `build`, or `both`), the observed fact, and the owner of the fix (`design`, `system`, `build`, or `vendor` for embedded third-party UI). Drop it otherwise. It scores against **one** criterion, the one whose anchor it breaks most directly. Other criteria and heuristics are tags only, because evaluators disagree about which heuristic a problem violates (Bastien & Scapin 1993). Design-to-build drift and system-adherence deviations stay unscored in the Fit block ([system-fit.md](system-fit.md)) unless they harm users on a criterion.

Required fields (Nielsen's three factors; labels are a design choice):

| Field | Question | Record |
|---|---|---|
| Frequency | How many users or screens? | rare / some / most |
| Impact | How hard to overcome? | cosmetic / slows / blocks or harms |
| Persistence | Once or every time? | once / repeated |

No formula turns the factors into severity until calibration. Judge severity on a 1-4 engineering scale, inspired by Jakob Nielsen's four usability-problem levels and reordered to match current engineering severity standards so 1 is worst: Severity 1 (critical, must fix before release), Severity 2 (major), Severity 3 (minor), Severity 4 (cosmetic). If it is not a problem, drop it. Always pair the number with its plain word in reports. In the rationale, use one or two sentences to name each factor and the context-card fact that drove the rating (primary task, stakes, user group).

When the user disputes a severity, ask for frequency, impact and persistence facts. Re-rate on new facts. Without them, keep the rating and record the user's view in the rationale as "user disagrees: [reason]". ("Disputed" is reserved for passes two or more levels apart, §3.)

**Severity to criterion score.** Score from the anchor in [rubric.md](rubric.md), no higher than the worst finding allows. Mapping severity levels to criterion scores is a design choice, uncalibrated.

| Worst finding | none | Severity 4 (cosmetic) | Severity 3 (minor) | Severity 2 (major) | Severity 1 (critical) |
|---|---|---|---|---|---|
| Max score | 4 | 3 | 2 | 1 | 0 |

Modifiers (design choice, uncalibrated): three or more Severity 3 (minor) findings on one criterion → at most 1. A Severity 2 (major) finding on a secondary path may limit the score as Severity 3 (minor) would; never on a primary path. The findings table keeps the true severity.

## 3. Passes and merging

| Pass | When |
|---|---|
| A. Heuristic sweep | Always |
| B. Cognitive walkthrough | Always, for each key task |
| C. Persona pass (B again, for 1-2 personas from the interview) | The context card shows high stakes or several distinct user groups |

Rate severity in each pass before merging. Same-model passes are correlated: less noise, not independent evaluators.

**Step ratings (pass B → H02).** At each step, ask NN/g's four walkthrough questions in our words: does the user aim for the right outcome, notice the action, link it to the outcome, and see progress after? Then rate the step in PURE style: 1 easy; 2 some effort, or any "no" the user recovers from (design choice); 3 hard, some target users likely fail. The worst step sets the task's rating (PURE). Steps rated 2-3 also become findings.

| H02 (mapping: design choice, uncalibrated) | When |
|---|---|
| 4 | Every step of every key task is 1 |
| 3 | One step is 2 |
| 2 | Several 2s, or a 3 on a secondary task |
| 1 | A 3 on a primary task |
| 0 | A key task cannot be completed |

**Merge.**
1. Cluster duplicates across passes (same element and problem). Keep the clearest evidence.
2. Severity is the mean of the passes that rated it a problem (Severity 1-4), rounded to the nearest level, with .5 rounding toward the worse severity (lower number) (design choice, uncalibrated). Drop any candidate that no pass rates as a problem.
3. A spread of 2+ levels: mark it **disputed** and ask about frequency and persistence in stage 9, then re-rate. If still unanswered, keep the mean and list it under provisional results.

## 4. Criterion → dimension → index

All values in this section are design choices, uncalibrated, except the equal weights.

| Score | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|
| Points (convex: major problems cost more) | 100 | 85 | 60 | 25 | 0 |

- **Importance weight** per criterion: 3 on a primary task the user named, 1 on peripheral surfaces, otherwise 2. A criterion that spans several screens or flows takes the highest weight among those where it has a finding or a score.
- **Dimension score:** the importance-weighted mean of points over the dimension's scored criteria. A criterion tagged with two dimensions counts in both. A dimension under 50% coverage is shown but left out of the index.
- **Dimension weights:** equal (1/8) by default, because no source supports other weights. Renormalize over the dimensions in the index.
- **Context multipliers:** apply only when the user confirmed the context in the interview or read-back. A doc or the design alone is not enough. Safety, finance or health: CE ×1.5. Public sector or regulated: AX ×1.5. Consumer onboarding: LD ×1.5. Data-dense expert tool: TF and CL ×1.5. Renormalize to 1 and print the final weights.
- **Index:** the weighted mean of the dimension scores, rounded.
- **Caps** (non-compensatory): any Severity 1 (critical) finding caps the index at 49 and the affected dimension at 40. A Severity 2 (major) finding on a primary-task path caps the index at 74. The rationale: Nielsen's top problem level (our Severity 1, critical) is a must-fix before release, and in PURE the worst step sets the task. Apply caps after weighting, to the estimate and both range bounds, and list each one with its finding ID.

## 5. Coverage and confidence

Coverage = Σ importance weights of scored criteria (O, U, capped O~) ÷ Σ importance weights of applicable criteria.

| Coverage (design choice, uncalibrated) | Output |
|---|---|
| ≥ 80%, every key task walked, interview done | Index and range |
| 50-79%, or ≥ 80% without the above | "Provisional index" and range |
| < 50% | No headline number: dimension findings and the not-assessable list only |

**Range** (design choice, uncalibrated): recompute with every X or I criterion at 2 (low) and at 4 (high), then apply caps. It is wide on purpose. One evaluator finds about a third of problems, and missing elements are the hardest to spot in static designs (Nielsen, NN/g, 1994 and 1995). A missing finding is weak evidence. At very high coverage (for example 95% or higher, when only one criterion remains unscored), both bounds can round to the same number; state in the report that a narrow range reflects high criteria coverage, not certainty about missed problems.

## 6. AI module score

Run only when intake found AI behavior; otherwise report "N/A", not 0. Agentic criteria apply only when the product acts for the user. Apply §2-§5 to the AI criteria as their own block, including a Severity 1 (critical) cap (AI score ≤ 49). The cap at 2 applies only to criteria [ai-module.md](ai-module.md) marks as interview-dependent. Never blend the AI score into the dimensions or the index. AI findings appear in the findings table but lower only the AI score (design choice).

## 7. Requirements fit (brief exists)

One row per stated requirement, with a screen as evidence. Count the rows per status. No number, no effect on the index.

| Status | Meaning |
|---|---|
| Met | A cited screen or flow delivers it |
| Partial | Part of it, or the happy path only |
| Missing | Applies; nothing delivers it |
| Contradicted | The design conflicts with it ("unresolved" if stage 4 didn't settle it) |

A requirement the sources cannot show goes to the not-assessable list, not under "missing".

### Fit (built web app or design/motion system present)

Report design-to-build drift and system adherence in the separate **Fit** block ([system-fit.md](system-fit.md)). No number, no effect on the index. A drift or off-system item becomes a scored finding only when it harms users on a criterion.

## 8. Outcome evidence

Report measured outcomes the user already has in a separate block. Never blend them into the index or use them to adjust it. Never simulate or estimate respondents' answers. Collect provenance first ([interview-bank.md](interview-bank.md)), since most published uses of scales omit quality checks (Perrig et al. 2024).

| Grade | Evidence quality |
|---|---|
| A | Real target users of the real product; unmodified instrument; n ≥ 20 for questionnaires (low end of NN/g's 20-30); reported with a CI |
| B | Provenance known, but an A condition is missing (e.g. a working prototype used on real tasks; this placement is a design choice) |
| C | Anecdotal, modified, respondents who only viewed the design, or unknown provenance |

- A/B/C grades evidence quality. It is never a SUS letter grade. Never convert a metric to curved letters or percentiles.
- Give every metric's n. Call n < 10 anecdotal (design choice, uncalibrated).
- NPS, CSAT and CES are record-only, since they don't measure usability. Support tickets are supporting evidence and get no grade.
- If nobody has used the product: write "No user-outcome evidence yet", then list what to collect first: task success, per-task SEQ, observed problems, and SUS or UX-Lite after real use with n ≥ 20.
- If outcomes and the index disagree, report a research question and adjust neither.

## 9. Provisional flags

| Flag | Trigger | Effect |
|---|---|---|
| Provisional pending redesign | Stage 6 Severity 1-2 (critical or major) on that screen or flow: an H12 finding, or one whose fix changes layout or flow | M results stay scored; state the re-check trigger |
| Disputed | §3 merge, still unanswered | Mean kept; listed |
| Provisional index | §5 coverage band | Shown on the headline |

## 10. Revisions

Compare findings only: **resolved**, **new**, **unchanged** (note any severity change in the text). Match findings by element and problem, not by ID. This applies both to revised designs and to reassessing a completed design-only review against a running build (or re-running a recorded walk after fixes). Show no score deltas: while the index is uncalibrated, a change in evidence can move it more than a change in the design.

## 11. Worked example (invented)

A three-screen expense-submission flow in a small-business mobile app. No brief, AI module off. The user confirmed it is a finance product, so CE gets ×1.5.

| ID | Finding | Evidence | Passes | Severity | Effect |
|---|---|---|---|---|---|
| F1 | Submit disabled, no reason shown, when the receipt photo is missing | O, form | A2 B2 | Severity 2, major (most, blocks, once) | H08 ≤ 1; primary path: index ≤ 74 |
| F2 | Delete and edit icons 20 px, 4 px apart | O, list | A3 B1 | Disputed. The user says deletes undo for 10 s (U), so Severity 3, minor | M03 ≤ 2 |
| F3 | Totals may not refresh after an edit | I | A | To verify | H03 stays ≥ 3 |

H06 (is a submitted report reversible?) is unanswered, so it is capped at 2. M06 is X, so it is excluded.

- **CE** (H06, H07, H08 at weight 3, H09, L07 at weight 3): (60×2 + 100×2 + 25×3 + 85×2 + 85×3) ÷ 12 = **68**.
- **Dimensions:** TF 80, CF 78, CC 90, CE 68, LD 85, CL 82, AX 70, ET 88. Weights: CE 1.5 ÷ 8.5 = 0.18; the others 1 ÷ 8.5 = 0.12.
- **Index:** (573 + 1.5×68) ÷ 8.5 = 79, capped by F1 → **74**. Coverage 76%, so provisional. Range 71-83 → capped 71-74.

Headline: "Provisional index 74 (range 71-74), coverage 76%, capped by F1. Uncalibrated."

## Sources

| Source | URL | Date |
|---|---|---|
| Nielsen, Severity Ratings for Usability Problems, NN/g (inspiration for the 4 problem levels and 3 factors; reordered to engineering Severity 1-4 so 1 is worst) | https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ | 1994-11-01 |
| Nielsen, The Theory Behind Heuristic Evaluations, NN/g | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/theory-heuristic-evaluations/ | 1994-11-01 |
| Flaherty, Cognitive Walkthroughs, NN/g | https://www.nngroup.com/articles/cognitive-walkthroughs/ | 2022-02-13 |
| Rohrer et al., PURE, CHI 2016 Extended Abstracts | https://measuringu.com/wp-content/uploads/2016/05/CHI-pure2016.pdf | 2016 |
| Bastien & Scapin, Ergonomic Criteria, INRIA RT-0156 (HAL inria-00070012) | https://indico.in2p3.fr/event/18767/contributions/72167/attachments/53427/69580/RT156.pdf | 1993-05 |
| Nielsen, Characteristics of Usability Problems Found by Heuristic Evaluation, NN/g | https://www.nngroup.com/articles/usability-problems-found-by-heuristic-evaluation/ | 1995-01-01 |
| Perrig et al., Frontiers in Computer Science | https://www.frontiersin.org/articles/10.3389/fcomp.2024.1368860/full | 2024-03-04 |
