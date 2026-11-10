# Report template

Fill the sections in this order. Replace every `{placeholder}`. If a section's condition is false, keep its heading and write one line saying why. Rules for every number are in [scoring.md](scoring.md).

```markdown
# UX review: {design name}
{date} · Sources: {Figma frames / screenshots (scale {n}x) / docs}

## 1. Scope
- Reviewed: {screens, flows, states}
- Context: users {…}; top tasks {…}; platform {…}; stakes {…}; focus requested {…}
- Passes: heuristic sweep; walkthrough of {tasks}; persona passes: {personas or none}

## 2. Top findings
1. {ID} {title}: severity {n}. {consequence for the user, one line}. Fix: {recommendation}.
2. …
3. …

## 3. Index
**Uncalibrated.** This index scores design attributes from an expert-style review. It is not measured usability and has not been checked against user outcomes.

| Index | Range | Coverage | Confidence | Caps triggered |
|---|---|---|---|---|
| {n, or "no headline number: coverage below 50%"} | {low}-{high} | {n}% | {index and range / provisional index / no headline number} | {ID: cap, or none} |

Weights: {TF 0.xx, CF 0.xx, …}. Context multipliers: {confirmed context, or none}.

## 4. Findings
| ID | Title | Criteria | Evidence | F / I / P | Sev | Rationale | Recommendation |
|---|---|---|---|---|---|---|---|
| F1 | {…} | {scored ID}; tags {…} | {class}: {screen/element} | {most / blocks / once} | {n} ({A n, B n, C n}; {disputed?}) | {…} | {…} |

To verify (inferred, not scored): {ID: claim, what would confirm it}

## 5. Dimensions
| Dim | Score | Coverage | In index? | Main findings |
|---|---|---|---|---|
| TF | {n} | {n}% | {yes / no: low coverage} | {IDs} |

## 6. AI module
{if off: "Not applicable: no AI behavior found at intake."}
AI score {n} (range {low}-{high}), coverage {n}%, caps {…}. Uncalibrated; separate from the index.

## 7. Requirements fit
{if no brief: "Not applicable: no brief."}
| Requirement | Status | Evidence | Note |
|---|---|---|---|
| {…} | {met / partial / missing / contradicted} | {screen} | {…} |

Totals: {n} met · {n} partial · {n} missing · {n} contradicted.

## 8. Outcome evidence
{or: "No user-outcome evidence yet. Collect first: {…}."}
| Metric | Value (n, CI) | Who, and what they used | Collected | Grade | Note |
|---|---|---|---|---|---|
| {instrument} | {…} | {…} | {date} | {A / B / C} | {…} |

Measured outcomes are a different construct from the index and are not blended into it. Disagreements: {research question, or none}.

## 9. Not assessable
| Criterion | Status | Why | What would lift it |
|---|---|---|---|
| {ID} | {X / I only / capped at 2} | {…} | {question or evidence} |

## 10. Provisional results
| Result | Screen or flow | Because of | Re-check when |
|---|---|---|---|
| {M ID / disputed F ID} | {…} | {finding ID} | {…} |

## 11. Revision comparison
{if first review: "Not applicable: first review."}
| Finding | Status | Evidence |
|---|---|---|
| {…} | {resolved / new / unchanged} | {…} |

No score comparison while the index is uncalibrated.

## 12. Validation
Run a moderated test with about five target users on {up to three top flagged flows}, with tasks {…}, watching for {finding IDs}. Expert review finds only part of what user testing finds.

## 13. Sources
| Source | URL | Date (published / checked) |
|---|---|---|
| {name} | {url} | {date} |
```

## Field definitions

| Field | Definition |
|---|---|
| ID | F1, F2… ordered by severity, then frequency |
| Criteria | The one criterion the finding is scored on, plus tags (heuristics, other criteria) |
| Evidence | Class (O, O~, U, Ud, I) and the screen or element |
| F / I / P | Frequency (rare / some / most), impact (cosmetic / slows / blocks or harms), persistence (once / repeated) |
| Sev | Merged severity from 0 to 4, with each pass's rating; "disputed" when passes differ by 2 or more |
| Rationale | One or two sentences linking the factors and the context to the severity |
| Recommendation | A concrete change, in one sentence; laws may explain it but are never the finding |
| Grade | Outcome-evidence quality, A/B/C. It is not a SUS letter grade |
