# Rubric

Index for the 26 core criteria. Anchors live in the criteria files; read only the one for the current stage.

| Stage (code) | Read | Criteria |
|---|---|---|
| 3 Inventory | this file | evidence class for every criterion |
| 6 Heuristic evaluation (H) | [criteria-heuristic.md](criteria-heuristic.md) | H01-H13 |
| 7 Laws and guidelines (L) | [criteria-laws.md](criteria-laws.md) | L01-L07 |
| 8 Measurable checks (M) | [criteria-measurable.md](criteria-measurable.md) | M01-M06 |

AI criteria (AI01-AI12) are in [ai-module.md](ai-module.md).

## Dimensions

| Code | Dimension | Criteria |
|---|---|---|
| TF | Task fit and efficiency | H01, H02, L04, L07, M03 |
| CF | Clarity and feedback | H03, H04, L02, L03, M04, M06 |
| CC | Consistency and conventions | H05 |
| CE | Control, error prevention and recovery | H06, H07, H08, H09, L07 |
| LD | Learnability and discoverability | H02, H11, L05 |
| CL | Cognitive load and minimalism | H10, L01, L02, L06 |
| AX | Accessibility and inclusivity | H12, M01, M02, M03, M04, M05 |
| ET | Engagement, trust and aesthetics | H13 |

## Evidence classes

| Class | Meaning |
|---|---|
| O | Observable from this source. Scored. |
| O~ | Partly observable: the design shows intent, not behavior. Scored, capped at 2 until an answer lifts it. |
| I | Inferable only. Listed "to verify", not scored. |
| X | Not assessable from this source. Unscored. A missing state is X, not a pass. |
| U | Needs an interview answer. |
| Ud | Intent stated in a doc. Counts as U for context and goals, and as I for claims about design behavior until the design shows it. |

Each criterion lists its class per source type. With several sources, take the strongest class (design choice).

Challenge entries use these classes plus **J**, reviewer judgment. J is report-only and never scored ([challenge.md](challenge.md)).

## Evidence by source type

| | Figma | Screenshots | Doc (brief, PRD, spec) | Code (not in v1) |
|---|---|---|---|---|
| Adds | Layers, variables and tokens (exact colors and sizes), auto-layout, annotations (comments are not readable through the MCP), prototype links, state variants | Pixels: layout, copy, sampled color | Intent, users, goals, requirements, sometimes metrics | Semantics, states, validation, keyboard behavior |
| Cannot show | Hit areas unless drawn, real behavior, semantics, latency, keyboard model | Frame scale (ask), hidden states, exact tokens, behavior | Whether the design delivers it | Field performance, real users |

Treat Paper as Figma when its structured data is readable, otherwise as screenshots (design choice).

## Generic 0-4 scale

Use when a criterion's own anchors don't settle the case.

| Score | Meaning | Worst finding |
|---|---|---|
| 4 | No problems found | none |
| 3 | Cosmetic issues only | severity 1 |
| 2 | Minor problems that slow or confuse some users | severity 2 |
| 1 | A major problem on a core path | severity 3 |
| 0 | A catastrophe: blocks a task or causes serious harm | severity 4 |

Severity levels follow Jakob Nielsen's 0-4 severity ratings (NN/g, https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/, 1994). Mapping them to scores is a design choice and uncalibrated. An anchor of 0 describes a blocker or serious harm (severity 4). Anchors for lesser problems stop at 1.

## Laws and maxims

Laws and maxims explain a finding; they are never the finding. Write the observed problem: "Delete sits 4 px from Save on the edit screen; Fitts's law explains the slip risk", never "violates Fitts's law". Maxims (Jakob, Tesler, Postel) appear only as explanations. Never use as a basis: the Zeigarnik memory effect, choice overload as a general rule, the three-click rule, 7±2 for menu size, Parkinson's law, the Pareto principle.

## Labels

Anchors are review judgment bands written for this rubric, not published thresholds. Thresholds from standards carry their source. Cut-offs no source sets are marked "inference" or "design choice".
