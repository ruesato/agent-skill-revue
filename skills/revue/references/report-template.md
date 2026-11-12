# Report template

Fill the sections in this order. Replace every `{placeholder}`. If a section's condition is false, keep its heading and write one line saying why. Rules for every number are in [scoring.md](scoring.md).

**Reading level.** Sections 1-3 are for the design team. Write what people see, what it costs them and what to change, in plain words; define any term of art on first use. Reference IDs (finding, challenge) trail the sentence in parentheses. Criterion codes, evidence classes (the Basis label in section 3 excepted), frequency/impact/persistence labels, contrast ratios, scores and point arithmetic belong from section 4 on; sections 1-3 carry none of them.

```markdown
# UX review: {design name}
{date} · Sources: {Figma frames / screenshots (scale {n}x) / docs}

## 1. Scope
- Reviewed: {screens, flows, states}
- Context: who uses it, what they came to do, where, and what is at stake; focus requested {…}
- Passes: {the review methods, in plain words, with the tasks walked and any persona passes}

## 2. Top findings
1. {What the person sees and what it costs them}. Fix: {recommendation}. ({F ID}, severity {n}{, disputed})
2. …
3. …

## 3. Challenges
{if nothing reached the report: "None: {why}."}
Your expected problems: {each as supported / deeper cause / not shown, with its evidence; or "none stated"}. First read: {blind, or "not blind" with the reason}.

**Pushbacks** (you answered; the concern stands. Up to 3)
- {C ID} {what the design does, and what it risks for whom}. You said: {answer}. What would settle it: {…}. Basis: {O / O~ / Ud / U / I / J}.

**Open questions** (no answer yet. Up to 5)
- {C ID} {question}. Why it matters: {who it affects, what it costs}. What would settle it: {…}. Basis: {…}.

**Decisions that held up** (up to 3)
- {the decision, with its screen or element}: {what it protects against}.

**Decided on purpose** (you named who chose it and why; challenges with no finding behind them, no limit. A finding you marked decided stays in the findings table with "decided by {who}: {reason}")
- {C ID} {the choice, with its screen or element}. Decided by {who}: {what they weighed}.

Also on the register: {C IDs, one line each, or none}. At most two entries are basis J; none is scored.

## 4. Index
**Uncalibrated.** This index scores design attributes from an expert-style review. It is not measured usability and has not been checked against user outcomes.

| Index | Range | Coverage | Confidence | Caps triggered |
|---|---|---|---|---|
| {n, or "no headline number: coverage below 50%"} | {low}-{high} | {n}% | {index and range / provisional index / no headline number} | {ID: cap, or none} |

Weights: {TF 0.xx, CF 0.xx, …}. Context multipliers: {confirmed context, or none}.

## 5. Findings
| ID | Title | Criteria | Evidence | F / I / P | Sev | Rationale | Recommendation |
|---|---|---|---|---|---|---|---|
| F1 | {…} | {scored ID}; tags {…} | {class}: {screen/element} | {most / blocks / once} | {n} ({A n, B n, C n}; {disputed?}) | {…} | {…} |

To verify (inferred, not scored): {ID: claim, what would confirm it}

## 6. Dimensions
| Dim | Score | Coverage | In index? | Main findings |
|---|---|---|---|---|
| TF | {n} | {n}% | {yes / no: low coverage} | {IDs} |

## 7. AI module
{if off: "Not applicable: no AI behavior found at intake."}
AI score {n} (range {low}-{high}), coverage {n}%, caps {…}. Uncalibrated; separate from the index.

## 8. Requirements fit
{if no brief: "Not applicable: no brief."}
| Requirement | Status | Evidence | Note |
|---|---|---|---|
| {…} | {met / partial / missing / contradicted} | {screen} | {…} |

Totals: {n} met · {n} partial · {n} missing · {n} contradicted.
Conflicts between requirements: {C IDs, or none}.

## 9. Outcome evidence
{or: "No user-outcome evidence yet. Collect first: {…}."}
| Metric | Value (n, CI) | Who, and what they used | Collected | Grade | Note |
|---|---|---|---|---|---|
| {instrument} | {…} | {…} | {date} | {A / B / C} | {…} |

Measured outcomes are a different construct from the index and are not blended into it. Disagreements: {research question, or none}.

## 10. Not assessable
| Criterion | Status | Why | What would lift it |
|---|---|---|---|
| {ID} | {X / I only / capped at 2} | {…} | {question or evidence} |

## 11. Provisional results
| Result | Screen or flow | Because of | Re-check when |
|---|---|---|---|
| {M ID / disputed F ID} | {…} | {finding ID} | {…} |

## 12. Revision comparison
{if first review: "Not applicable: first review."}
| Finding | Status | Evidence |
|---|---|---|
| {…} | {resolved / new / unchanged} | {…} |

No score comparison while the index is uncalibrated.

## 13. Validation
Run a moderated test with about five target users on {up to three top flagged flows}, with tasks {…}, watching for {finding IDs}. Expert review finds only part of what user testing finds.

## 14. Sources
| Source | URL | Date (published / checked) |
|---|---|---|
| {name} | {url} | {date} |
```

## Field definitions

| Field | Definition |
|---|---|
| ID | F1, F2… ordered by severity, then frequency. Challenges use C1, C2…; a challenge that became a finding appears once, as the finding |
| Criteria | The one criterion the finding is scored on, plus tags (heuristics, other criteria) |
| Evidence | Class (O, O~, U, Ud, I) and the screen or element. Challenges may also carry J, reviewer judgment: report-only, never scored |
| F / I / P | Frequency (rare / some / most), impact (cosmetic / slows / blocks or harms), persistence (once / repeated) |
| Sev | Merged severity from 0 to 4, with each pass's rating; "disputed" when passes differ by 2 or more |
| Rationale | One or two sentences linking the factors and the context to the severity |
| Recommendation | A concrete change, in one sentence; laws may explain it but are never the finding |
| Grade | Outcome-evidence quality, A/B/C. It is not a SUS letter grade |

## Top-findings example (invented)

1. The Submit button turns grey with no explanation when the receipt photo is missing, so people cannot tell what to fix. Fix: say what is missing beside the button. (F1, severity 3)
