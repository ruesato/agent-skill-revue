# Heuristic criteria (stage 6)

H01-H13. Score each 0-4, or mark it not assessable with a reason. Score by severity and consequence; heuristic names are tags only, because assigning a problem to one heuristic is only partly reproducible [BS].

**Legend.** Evidence: O observable; O~ partly observable, max 2 until an answer lifts it; I inferable, shown as "to verify", not scored; X not assessable; U needs an answer; Ud stated in a doc (U for goals, I for claims about behavior). Generic scale when a row doesn't settle a case: 4 none, 3 cosmetic (Severity 4), 2 minor (Severity 3), 1 major on a core path (Severity 2), 0 critical/catastrophe (Severity 1). Laws and maxims explain findings; they are never the finding. Anchors are judgment bands written for this rubric; counts marked "inference" have no published source. **Lift** = interview question IDs in [interview-bank.md](interview-bank.md).

### H01 Goal and task fit · TF
Tags: ISO 9241-110 suitability for the user's tasks. **Look at:** each top task on the context card: is there a complete path, and does anything crowd it?

| Score | Anchor |
|---|---|
| 4 | Every top task is supported end to end, in the way the stated goals describe. |
| 3 | All top tasks supported; a secondary feature distracts slightly. |
| 2 | A top task is only partly supported, or out-of-scope features crowd it. |
| 1 | A top task needs a workaround or must be finished outside the product. |
| 0 | A primary goal has no supporting path. |

Evidence: Fig O~ · Shot O~ · Doc Ud · Build O~ (goals still need U). Above 2 needs a U answer on goals. Lift: G1, G2, C-H01. Sources: [ISO11], [ISO110].

### H02 Key-task walkthrough · LD/TF
Tags: cognitive walkthrough. **Look at:** each step of each top task. Ask: will the user aim for the right outcome, notice the control, connect the control to that outcome, and see progress after acting? Any "no" is a failed step. Rate each step easy, some effort, or hard (some users would fail); the worst step sets the task.

| Score | Anchor |
|---|---|
| 4 | Every step passes all four questions and rates easy. |
| 3 | One step takes some effort. |
| 2 | Several steps take some effort. |
| 1 | A step on a primary task rates hard. |
| 0 | The task cannot be completed. |

Mapping three step ratings onto 0-4 is a design choice. Evidence: Fig O (prototype links or one frame per step) · Shot O~ · Doc X · Build O (live flow walked). Lift: G2, C-H02. Sources: [NNG-CW], [PURE].

### H03 System status, feedback and progress · CF
Tags: Nielsen 1 Visibility of system status; ISO self-descriptiveness. **Look at:** every async action and its feedback state; loading, error and empty states; step indicators. Duration classes [NNG-RT]: about 0.1 s feels instant; past about 1 s show that work is happening; past about 10 s show percent done and offer cancel.

| Score | Anchor |
|---|---|
| 4 | Every async action has a state matching its duration class; error and empty states exist; multi-step flows show step x of y. |
| 3 | Most states present; long operations lack cancel. |
| 2 | Spinners only, with no determinate progress for long operations, or progress shown with the total unknown. |
| 1 | Loading states missing for operations known to be slow, or no progress shown in a flow of 4+ steps. |
| 0 | No feedback states on a key task, so users cannot tell whether an action worked. |

Evidence: Fig O when states are drawn; missing states are X, not a pass · Shot O~ · Doc I · Build O for reached states (unreached states are X; observable layout-shift jank or broken loads score here). Lift: C-H03. Sources: [NNG-H], [NNG-RT].

### H04 Language, labels and information scent · CF
Tags: Nielsen 2 Match between system and the real world; significance of codes [BS]. **Look at:** nav labels, headings, buttons, menu entries. Does each label alone predict what is behind it, without overlapping others, in the users' vocabulary?

| Score | Anchor |
|---|---|
| 4 | Labels specific, mutually distinct and in task vocabulary; buttons name the action; copy plain. |
| 3 | One or two vague labels. |
| 2 | Several overlapping or catch-all labels ("More", "Misc"), or plain and dense copy mixed. |
| 1 | Key tasks require guessing which label leads where, or labels are jargon or brand names that give no cue. |
| 0 | Labels leave a key task impossible to find or finish without outside help. |

A static review flags findability risk only; tree tests or first-click data confirm it. A readability formula (e.g. Flesch Reading Ease 60+) is a rough proxy for running text only, meaningless under about 100 words. Evidence: Fig O · Shot O · Doc O (copy deck) · Build O. Lift: C-H04. Sources: [NNG-H], [PC], [COGA].

### H05 Consistency and conventions · CC
Tags: Nielsen 4 Consistency and standards; ISO conformity with user expectations; Shneiderman 1. **Look at:** the same function across screens (same component, same label?); library instances versus detached copies; platform or design-system conventions; help entry point position (WCAG 3.2.6 Consistent Help).

| Score | Anchor |
|---|---|
| 4 | Same component and label for the same function everywhere; conventions followed; help in the same relative place; deviations deliberate and low risk. |
| 3 | One unconventional high-frequency pattern or one inconsistency. |
| 2 | Several. |
| 1 | Core navigation is unconventional. |
| 0 | An invented interaction model for a common task, with no cue. |

Jakob's law (users expect a product to work like the ones they already use) may explain a finding [JAKOB]. Your own sense of convention is a bias: ask which products set expectations. Evidence: Fig O (library instances) · Shot O~ · Doc I · Build O. Lift: C-H05. Sources: [NNG-H], [SHN], [WCAG].

### H06 User control and freedom · CE
Tags: Nielsen 3 User control and freedom; Shneiderman 6, 7; ISO controllability. **Look at:** cancel, back or close in each flow and modal; undo or confirmation on destructive actions; extra confirmation on hard-to-recover actions [APPLE].

| Score | Anchor |
|---|---|
| 4 | Exit, cancel or back in every flow and modal; destructive actions undoable or confirmed. |
| 3 | Exits everywhere; one low-impact destructive action lacks undo. |
| 2 | Exits present, but some destructive actions are irreversible without confirmation. |
| 1 | A step or modal on a core path has no way out except finishing. |
| 0 | Trapped flows, or a destructive action with no safeguard. |

Evidence: Fig O for exits; reversibility U · Shot O~ · Doc I · Build O for reached exits and undo/confirm (destructive paths remain U unless safely testable locally). Reversibility above 2 needs O in build or U. Lift: C-H06. Sources: [NNG-H], [SHN], [APPLE].

### H07 Error prevention and input tolerance · CE
Tags: Nielsen 5 Error prevention; ISO use error robustness. **Look at:** format hints, masks, constraints and defaults on inputs; whether spaces, dashes and case variants are accepted; data asked twice in one process (WCAG 3.3.7 Redundant Entry).

| Score | Anchor |
|---|---|
| 4 | Common format variants accepted and normalized; constraints and defaults prevent errors; known data not re-asked. |
| 3 | Constraints and hints present; one field strict without an example. |
| 2 | Strict formats, with examples. |
| 1 | Strict formats with no examples on a core path. |
| 0 | Strict formats with generic errors, or known data entered again (e.g. confirm email). |

Postel's robustness principle (accept liberally) is a protocol maxim; cite it only as an analogy [RFC761]. Evidence: Fig O~ (hints visible; accepted formats X) · Shot O~ · Doc I · Build O (live input tolerance and constraints; layout-shift mis-click risk scores here). Lift: C-H07. Sources: [NNG-H], [WCAG], [RFC761].

### H08 Error messages and recovery · CE
Tags: Nielsen 9 Help users recognize, diagnose, and recover from errors; ISO use error robustness. **Look at:** every designed error state: specificity, fix, placement, non-color cue, kept input.

| Score | Anchor |
|---|---|
| 4 | Every error is specific, says what to do, sits by the field and in a summary, is not color-only, and keeps the input. |
| 3 | Errors specific and well placed; one lacks a fix or a summary. |
| 2 | Generic messages ("Invalid input"). |
| 1 | Errors shown by color alone, or away from the field, or input cleared. |
| 0 | No error states designed. |

Network failures and server rejections are rarely drawn; ask or trigger with fixtures in a running build. Evidence: Fig O if drawn, else X · Shot O~ · Doc I · Build O for reached error states, else X (user-visible console or failed-request breakage counts as O). Lift: C-H08. Sources: [GOVUK], [NNG-F], [COGA].

### H09 Closure, endings and worst moments · CE
Tags: Shneiderman 4 (closure). **Look at:** completion, success and confirmation screens; the worst-friction moment in each flow (payment, error, wait); resume-where-you-left-off.

| Score | Anchor |
|---|---|
| 4 | Completion states confirm the outcome and give next steps; the worst-friction moment is mitigated (saved state, undo, explanation). |
| 3 | Clear completion; the friction point is unmitigated. |
| 2 | Generic confirmation. |
| 1 | The flow ends abruptly or in an error state. |
| 0 | No completion state, or the worst moment is destructive or unrecoverable. |

The peak-end rule comes from studies of painful episodes; applying it to task software is inference [PE]. A design or build shows candidate peaks only; where the real peak sits needs U. Evidence: Fig O · Shot O~ · Doc I · Build O for reached completion states. Lift: C-H09. Sources: [SHN], [PE].

### H10 Recognition over recall and memory load · CL
Tags: Nielsen 6 Recognition rather than recall; Shneiderman 8. **Look at:** what users must carry between steps (codes, earlier values, comparisons across pages); whether context is shown again; whether long strings are chunked.

| Score | Anchor |
|---|---|
| 4 | Nothing carried across steps; context re-displayed; long strings chunked. |
| 3 | 1-2 items carried. |
| 2 | 3-4 items carried. |
| 1 | More than 4 items carried, with no visible reference. |
| 0 | The user must memorize or transcribe unchunked data from a screen that has gone. |

Counts are inference, using Cowan's estimate of about four chunks as a planning figure [COWAN]. Some users hold only one to three items [COGA]; read the counts as generous when the context card names them. Evidence: Fig O · Shot O~ · Doc X · Build O. Lift: C-H10. Sources: [NNG-H], [COWAN], [COGA].

### H11 Help, onboarding and discoverability · LD
Tags: Nielsen 10 Help and documentation; ISO learnability; signifiers [NORMAN]. **Look at:** whether primary actions look interactive; contextual help; empty states that guide; onboarding.

| Score | Anchor |
|---|---|
| 4 | Primary actions look interactive; contextual help and guiding empty states where users need them. |
| 3 | Signifiers clear; one complex step lacks help. |
| 2 | Help only outside the flow, or weak signifiers (e.g. clickable plain text). |
| 1 | A key action has no signifier, and help is outside the flow. |
| 0 | Key actions have no signifiers and there is no help. |

Evidence: Fig O · Shot O · Doc Ud (external docs) · Build O. Lift: C-H11. Sources: [NNG-H], [NORMAN], [COGA].

### H12 Structural accessibility (triage) · AX
Tags: WCAG 2.2. **Look at:** information by color alone (1.4.1); drag or gesture actions without a single-pointer alternative (2.5.7); login with a memory, transcription or puzzle test, blocked paste, or no CAPTCHA alternative (3.3.8); custom widgets against known APG or platform patterns, with their states; reading and focus order annotated (1.3.1, 2.4.3); headings and labels (2.4.6); keyboard model (2.1.x).

| Score | Anchor |
|---|---|
| 4 | No color-only information; every drag or gesture has a visible alternative; no cognitive test at login; custom widgets map to known patterns with states; reading and focus order verified (and assistive-technology tested for a build). |
| 3 | One minor gap, e.g. annotations partial, or keyboard and accessibility tree clean in a build without real assistive-technology testing. |
| 2 | Custom controls with no obvious pattern; annotations absent; or static sources without keyboard/AT verification. |
| 1 | One core-path element is color-only or gesture-only, or a key-flow widget has no keyboard model. |
| 0 | Key functions gesture-only, color-only state across key flows, or a transcription or puzzle gate. |

**Severity 1-2 (critical or major) here marks M results provisional for that screen or flow.** Evidence: Fig O~ (annotation kits) · Shot O~ · Doc I · Build O~ (a clean keyboard walk and accessibility-tree inspection lift the cap from 2 to at most 3; score 4 still requires real screen-reader or assistive-technology testing). Lift: C-H12. Sources: [WCAG], [APG].

### H13 Trust, honesty and credibility · ET
Tags: ISO user engagement. **Look at:** preselected options, confirmshaming, unequal accept and decline, countdowns and scarcity claims, costs revealed late, cancellation path length, nagging, disguised ads; credibility signals where money or data is committed.

| Score | Anchor |
|---|---|
| 4 | No deceptive pattern; accept and decline equally prominent; costs shown before commitment; cancelling as easy as signing up; credibility signals where money or data is committed. |
| 3 | One soft pattern (e.g. mild nagging). |
| 2 | One clear pattern (preselected upsell, confirmshaming). |
| 1 | Several clear patterns. |
| 0 | Fake urgency or scarcity, hidden costs, or obstructed cancellation. |

Flag possible regulatory exposure (e.g. EU DSA Art. 25 for online platforms); not legal advice. Don't score visual polish as usability: attractive designs are judged easier than they are. Evidence: Fig O~ · Shot O~ · Doc I · Build O~ (rendered flows observed; whether a countdown or scarcity claim is real stays X without U). Lift: C-H13. Sources: [DD], [NNG-DP], [DSA].

## Sources

| Key | Source |
|---|---|
| NNG-H | Jakob Nielsen, "10 Usability Heuristics for User Interface Design", NN/g, https://www.nngroup.com/articles/ten-usability-heuristics/, 1994, last reviewed 2024-01-30. Heuristics used with credit to Jakob Nielsen; descriptions are ours. |
| NNG-CW | Kim Flaherty, "Cognitive Walkthroughs", NN/g, https://www.nngroup.com/articles/cognitive-walkthroughs/, 2022-02-13. |
| PURE | Rohrer, Wendt, Sauro, Boyle, Cole, "Practical Usability Rating by Experts (PURE)", CHI 2016 Extended Abstracts, https://measuringu.com/wp-content/uploads/2016/05/CHI-pure2016.pdf. |
| NNG-RT | Jakob Nielsen, "Response Times: The 3 Important Limits", NN/g, https://www.nngroup.com/articles/response-times-3-important-limits/, 1993, updated 2014. |
| PC | Pirolli, Card, "Information Foraging", Psychological Review 106(4), 1999, https://doi.org/10.1037/0033-295X.106.4.643. |
| BS | Bastien, Scapin, "Ergonomic Criteria for the Evaluation of Human-Computer Interfaces", INRIA RT-0156, May 1993, https://indico.in2p3.fr/event/18767/contributions/72167/attachments/53427/69580/RT156.pdf. |
| SHN | Ben Shneiderman, "The Eight Golden Rules of Interface Design", https://www.cs.umd.edu/users/ben/goldenrules.html. |
| JAKOB | Jakob Nielsen, "The End of Web Design", NN/g, https://www.nngroup.com/articles/end-of-web-design/, 2000-07-22. |
| RFC761 | RFC 761, DoD Standard Transmission Control Protocol, §2.10, https://www.rfc-editor.org/rfc/rfc761, January 1980. |
| APPLE | Apple, "Customize your app for Assistive Access", WWDC25 session 238, https://developer.apple.com/videos/play/wwdc2025/238/ (June 2025), and "Meet Assistive Access", WWDC23 session 10032, https://developer.apple.com/videos/play/wwdc2023/10032/ (June 2023). Both advise removing hard-to-reverse actions or adding a confirmation step. Search snippets only; read the sessions before relying on more than that. |
| GOVUK | GOV.UK Design System, Text input, https://design-system.service.gov.uk/components/text-input/, checked 2026-11-06. Open Government Licence v3.0. |
| NNG-F | "Web Form Design Guidelines", NN/g, https://www.nngroup.com/articles/web-form-design/, 2016-05-01. |
| COGA | W3C, "Making Content Usable for People with Cognitive and Learning Disabilities", Working Group Note, https://www.w3.org/TR/coga-usable/, 2021-04-29. |
| COWAN | Cowan, "The magical number 4 in short-term memory", Behavioral and Brain Sciences 24(1), 2001, https://doi.org/10.1017/S0140525X01003922. |
| PE | Alaybek, Dalal, Fyffe, peak-end meta-analysis, Organizational Behavior and Human Decision Processes 170, 2022, https://doi.org/10.1016/j.obhdp.2022.104149. |
| NORMAN | Don Norman, The Design of Everyday Things, revised ed., Basic Books, 2013, https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/. |
| WCAG | WCAG 2.2, W3C Recommendation, https://www.w3.org/TR/WCAG22/, copyright W3C. Version dated 2024-12-12. |
| APG | W3C, ARIA Authoring Practices Guide, https://www.w3.org/WAI/ARIA/apg/, checked 2026-11-06. |
| DD | Brignull and Leiser, deceptive.design, Types, https://www.deceptive.design/types, checked 2026-11-06. A living list; cite the date. |
| NNG-DP | Maria Rosala, deceptive patterns article, NN/g, https://www.nngroup.com/articles/deceptive-patterns/, 2023-12-01. |
| DSA | Regulation (EU) 2022/2065 (Digital Services Act), Art. 25, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2065. |
| ISO11 | ISO 9241-11:2018, Usability: definitions and concepts, https://www.iso.org/standard/63500.html. |
| ISO110 | ISO 9241-110:2020, Interaction principles, https://www.iso.org/standard/75258.html. Principle names only. |
