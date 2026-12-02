# Interview bank

Questions for stages 2, 4, 5 and 9 of [flow.md](flow.md). Criterion IDs are defined in the three criteria files and indexed in [rubric.md](rubric.md).

## A. How to run interviews

- **Read first, ask second.** Ask only what the brief, design, comments, annotations, component descriptions and running build cannot answer. If a source already states or demonstrates it, quote or cite it and ask for confirmation only where needed.
- **Stage 4 completeness check.** Before leaving stage 4, verify that every field marked "ask in stage 4" on the context-of-use card entered the queue and was asked.
- **One or two questions per turn** (design choice, no source). Ask two only when both are short and narrow and neither would steer the answer to the other; a long or broad question goes alone. Wait for the reply before asking more. Two exceptions: the stage 2 intake, a few fixed questions sent in one message; and the stage 5 and 9 read-backs, one message each.
- **The queue.** Candidate questions wait in one ranked queue (section E). Any stage may add to it; each turn takes from the top. In stage 3 the queue holds the current flow's questions; the rest wait for stage 4. A question the sources already answer never enters it. Tell the user once, when the first question is asked, that they can answer later.
- **Groups.** Ask related questions together, at most seven to a group; in stage 3 a flow is a group, split if longer. Open a group with one or two sentences on what it covers, without listing its questions. When it ends, summarize its answers in a few lines for the user to correct, in the same message that opens the next.
- **Progress.** End each turn that asks from the queue with "(Question 5 of 12)" or "(Questions 5-6 of 12)". The total is every question in `state.md` that is not dropped; the first number is those closed or marked "answer later", plus one. Say "of 12 so far" until stage 3 is done. Leave the counter out once a tool result says the Revue progress band is on screen, and print it again if a later one says the band is off screen.
- **Answers.** An answer ends the question, and so does "I don't know". "Answer later" does not: park the question, say you will come back to it, and move on. One reply may answer several queued questions; map each answer to its question and do not re-ask it. Put no options or example answers in a question. If the user asks for suggestions, give examples and say they are examples, not a recommended pick.
- **Parked questions.** Keep a list. Re-ask each once, before the stage that parked it is done (stage 4, stage 9). A question still parked at report time is unresolved, and the criteria it would lift stay capped at 2. "Will check later" and "not yet" about a fact the user must go and look up count as "answer later".
- **Carry the hypothesis.** Each question names what you saw and why it might matter: "I see X. That would be a problem if Y. Is Y true?"
- **One ask per question.** A question holds one ask. Probes listed with it are asked only when the answer leaves the point open; they do not count toward the cap of 7.
- **Neutral and open.** Ask what happens, not whether it is good. No leading phrasing ("don't you think", "wouldn't it be better"), no hinting at the expected answer, no scale or option list up front, no request for a rating of the design.
- **Stated concern, open question.** Say what you saw and why it might matter, then ask openly. Neutral wording means the answer is not hinted at; it does not mean hiding your view.
- **"I don't know" is an answer.** Record it, do not press, do not fill the gap yourself. The criterion stays capped or not assessable. For a challenge question, record "not known" in the register as an open question for the report.
- **Record every answer** in this form:

| Field | Content |
|---|---|
| Question ID | e.g. C-H06 |
| Answer | the user's words, shortened |
| Basis | measured data / observed sessions / recollection / belief |
| Criteria lifted | e.g. H06 reversibility: capped 2 to assessable |
| Evidence class change | e.g. U to O (stated, with basis) |
| Contradiction | resolved / unresolved / none |

- AI-specific questions: see [ai-module.md](ai-module.md) (numbered Q-AI1 to Q-AI31). Ask them only when intake turned the module on.

## B. Goals and context interview

Use when no brief exists. At most 7 questions, sent together as one short intake. Skip any question the sources already answer.

| ID | Exact wording | Informs |
|---|---|---|
| G1 | "Who uses this product?" Probes: "How often do they use it, and how expert are they?" "What about their abilities, language or situation matters?" | H01, H05, H10, L04; frequency ratings in every finding |
| G2 | "What is this product for? What are the three most important things people do with it, and what does success look like for each (completed, how fast, how many mistakes are tolerable)?" | H01, H02, L04; which criteria get importance 3 |
| G3 | "Which platforms and devices is it for?" Probes: "Where and in what conditions do people use it?" "What scale are these frames at?" (only when the source does not show it) | H12, M03, M04, M05; context multipliers. Ask scale only when the source does not show it |
| G4 | "What stage is this design at, and what has been decided versus still open?" | Which findings are actionable; scope |
| G5 | "Does any part of the product generate content, recommend, act for the user or classify people using a model?" Probe: "Which markets or rules apply?" | AI module on/off; H13, AI02; accessibility bar |
| G6 | "What do you want this review to focus on, and what would stop a launch?" | Scope; what counts as Severity 1 (critical) |
| G7 | "If someone gets something wrong or misreads this, what happens to them and to you?" | Risk level; persona-pass decision; context multipliers |

**Context-of-use card** (complete before stage 3):

| Field | Filled from | Note |
|---|---|---|
| Users | G1 | Primary persona marked |
| Goals | G2 | One line |
| Top tasks | G2 | Max 3; these get importance 3 |
| Environment | G3 | Devices, conditions, interruptions |
| Success | G2 | Per task |
| Platform and risk | G3, G5, G7 | Platform, frame scale, markets, stakes |
| Review focus | G4, G6 | Stage, focus, launch blockers |

Mark each field "stated" (user said it) or "assumed" (you inferred it). Context multipliers apply only to stated fields.

## C. Confirmation questions (brief exists)

Fill the card from the brief first, marking fields "intent in doc". Then ask at most two questions:

| ID | Wording |
|---|---|
| CF1 | "I read the brief as: [the fields it states]. It does not state [the fields it leaves out]; I'll ask about those after reading the design. What in that is still true, and what has changed?" |
| CF2 | "What should this review focus on, and does any of it involve AI behavior?" |

A card field the brief leaves empty goes into the stage 4 queue, not into this step. Treat brief claims about design behavior as unconfirmed until the design shows them.

## D. Clarification bank

Adapt wording to the screens at hand and add the hypothesis. L03 has no question; L02 rarely needs one.

| ID | Question | Lifts | Ask when |
|---|---|---|---|
| C-H01 | "Which flows are primary and which secondary? Is this new or a redesign, and what did the earlier version get wrong?" | H01 | Sources do not rank flows, or secondary features take as much room as primary ones |
| C-H02 | "For each top task, what does the user already know when starting? At which step do people stop or ask for help today?" | H02 | A top task spans several steps |
| C-H03 | "What happens on a slow network, a failure, empty data, partial data and a timeout? Are those states designed? Which operations take over about 1 s or about 10 s?" | H03, M06 | An async action has no loading, empty or failure state drawn |
| C-H04 | "What words do users use for these things? Is there tree-test, first-click or search-term data?" | H04 | Labels are brand-specific, catch-all or differ from the brief's vocabulary |
| C-H05 | "Which design system, motion system, platform conventions or competing products shape what users expect here?" | H05, Fit | Components depart from the library or platform, a custom pattern serves a common task, or no system artifact was supplied |
| C-H06 | "After someone submits, confirms or deletes, what can they undo or cancel? What can actually be reversed on the back end?" | H06 | A destructive or irreversible-looking action has no undo drawn |
| C-H07 | "What validation and constraints does the back end enforce? Which input formats does it accept?" | H07 | Strict formats, repeated entry, or format hints with no accepted variants known |
| C-H08 | "Which error states exist, including network failures and server rejections? Can you show each?" | H08 | Only success states, or only inline validation, are drawn |
| C-H09 | "What does 'done' look like to the user in each flow? Which moments do users remember as the worst?" | H09 | A flow ends with no completion state, or the brief names none |
| C-H10 | "Are users interrupted mid-task? Must they carry information between screens or devices?" | H10 | A task needs data from an earlier or other screen |
| C-H11 | "What onboarding, documentation and support exist outside these screens? What do users already believe about how this works?" | H11 | No help or guiding empty states drawn, or the audience is new to the product |
| C-H12 | "How does someone finish each flow without a mouse, and in what order do they move through it?" Probes: "Has it been used with a screen reader or other assistive technology?" "Do icon-only buttons have accessible names?" "What happens with paste, password managers and any CAPTCHA?" "Which WCAG level is the target?" | H12 | Custom controls, drag or gesture input, login or CAPTCHA, icon-only buttons |
| C-H13 | "Where a timer or limited-availability message appears, what drives it? Walk me through how someone cancels, and how someone signs up." | H13 | Timers, scarcity, upsells, subscriptions, consent or cancellation flows |
| C-L01 | "How familiar are users with these options? Which options do people pick most (usage data)?" | L01 | A decision point offers 8 or more peer options |
| C-L02 | "Which action is primary in this view?" | L02 | Two or more actions have equal emphasis |
| C-L04 | "How often is each task done, and by novice or expert users? How many steps do users put up with for it today?" | L04 | A top task has avoidable steps or no shortcut for frequent use |
| C-L05 | "Which features do people use often (analytics)? Is it used by touch, mouse or both? Is hover-intent tolerance built?" | L05 | Nested menus, 3 or more levels, or advanced features on the first screen |
| C-L06 | "Do users scan or read here?" | L06 | A text-heavy screen |
| C-L07 | "Which fields are required by the back end, a legal rule or a payment provider?" | L07 | A form has fields the brief does not justify |
| C-M01 | "What is the frame scale? Are color tokens or variables available? How does the design handle Increase Contrast, Reduce Transparency and forced colors?" | M01 | Text over imagery or translucent material, or only sampled pixels are available |
| C-M02 | "Are focus states designed? Do sticky headers, footers or cookie banners overlay content?" | M02 | Interactive components have no focus variant (skip if observed directly in a running build) |
| C-M03 | "What are the real hit areas of icon buttons and inline links? Which devices are in scope, and is use one-handed or two-handed?" | M03 | Small icons or links, or hit areas not drawn (skip hit-area ask if measured in a running build) |
| C-M04 | "Do you use platform text styles and dynamic type? What happens at 200% text size?" | M04 | Fixed type sizes, or no large-type frame (skip 200% ask if verified in a running build) |
| C-M05 | "What happens to the layout at 200% text size and at 400% zoom?" Probes: "Do any text containers have a fixed height?" "Are there designs for compact, medium and expanded widths?" | M05 | One frame size, or fixed-height containers (skip if reflow and text spacing were verified in a running build) |
| C-M06 | "What are the field Core Web Vitals at the 75th percentile for mobile and desktop? Is real-user monitoring in place? Are there latency budgets?" | M06 | Heavy media, long lists, or the brief names speed; for native apps use C-H03 instead |
| C-BLD1 | "Does this build implement the reviewed design, or is it the current baseline before a redesign?" Probes: "What command or local URL starts it, and what mock fixtures exist?" "Does localhost talk to any live or staging backend, analytics or email?" | Build intake, Fit | A running web app is in scope (ask at stage 1 intake) |
| C-BLD2 | "Which signed-out and signed-in states are in scope?" Probe: "Do you have a throwaway local test account you can sign into in the browser?" | Build intake, Auth states | A running web app with authentication is in scope (ask at stage 1 intake) |
| C-SYS1 | "Where do the design tokens, component guidelines and any motion rules live?" | Fit | A design system or motion system is in scope |
| C-AI01 | "What user problem does the AI solve, and what evidence shows it? What happens when AI is off or unavailable?" | AI01 | AI module on and the brief gives no problem or fallback |
| C-AI04 | "When does the system ask clarifying questions?" | AI04 | AI module on and the input is open-ended |

## E. Ranking rule

Design choice, uncalibrated. This orders questions; it produces no score. Apply it within each flow in stage 3 and again in the cross-flow pass in stage 4. In stage 4, contradictions form the first group; theme groups follow in the order of their top-ranked question, ranked inside each.

1. **Contradictions first.** Any conflict between brief, design, comments and annotations, and every register entry under Conflicts, goes first, each as its own question. Unanswered contradictions stay marked unresolved.
2. **Then challenge questions** (section I), in register rank order ([challenge.md](challenge.md)). They lift no criterion and are not dropped for that. Keep asking the next-ranked entry while it passes the materiality test and the user's answers stay substantive. Stop after two answers in a row that give no reason, fact or decision; "not known" and "answer later" are such answers. Count challenge questions only (a probe belongs to its question); contradictions and bank questions do not count. Break ties in rank by register ID. Design choice, uncalibrated.
3. **Then importance times evidence gap**, tallied per candidate question:
   - Importance of each criterion the question lifts: 3 if it sits on a top task or the card shows high stakes; 2 default; 1 for peripheral screens.
   - Evidence gap: 2 if the criterion is not assessable, inferable only, or capped at 2 awaiting an answer; 1 if partly observable or only stated in a doc; 0 if observed.
   - Question priority = the sum of importance x gap over the criteria it lifts. Ask the highest first; break ties toward the question lifting more criteria. Drop questions at 0; this rule applies to this tier only.

## F. Follow-up interview (stage 9)

| Trigger | Wording |
|---|---|
| Criterion still capped or partly observable, importance 3 | Re-ask its bank question, naming what the earlier answer left open |
| Two passes disagree by 2 or more severity levels | "In [flow], how often do people reach [step]? When they do, what does it cost them, and does it keep happening?" (frequency, impact, persistence) |
| Register entry of stakes 3 left unresolved because stage 4 never asked it | Ask it once. An entry answered "not known" is not re-asked |
| Provisional measurable result | "Will [screens S] change because of [finding F]? If so, I will mark their measurable results provisional until new frames exist." |
| Outcome numbers offered | Section G |

Order: capped criteria, unresolved register entries, disagreements, provisional items, outcome evidence. Ask them in that order, then re-ask the questions parked in this stage once. Then read back the top findings (section H).

## G. Outcome-evidence provenance

Open with: "Has anyone used this, or only seen it?" If only seen, accept no survey rating as a usability score, record expectations and any prototype task sessions, and report "no user-outcome evidence yet". Never simulate respondents or invent answers. Collect in this order: task success, per-task ease, observed problems.

For any survey metric the user offers, ask provenance before interpreting:

| ID | Question |
|---|---|
| O1 | "Which instrument, exact version and scale length? Was anything changed or dropped?" |
| O2 | "How was it scored (for SUS, were the negatively worded items reverse-scored)?" |
| O3 | "Who answered, how many, how were they recruited, and what was the response rate?" |
| O4 | "Had they used the real product, a working prototype, or only seen screens?" |
| O5 | "When was it collected, and was it per task or overall?" |
| O6 | "How was it analyzed: which interval, which benchmark, from which year?" |
| O7 | "Was a free-text 'why' collected?" |

Then behavioral evidence:

| ID | Ask for | Note |
|---|---|---|
| B1 | Task success per top task, with the definition of success | First choice: satisfaction scores track performance only weakly |
| B2 | Time on task, steps and errors per task | |
| B3 | Observed problems: sessions observed, user types, verbatim quotes | |
| B4 | Retention, adoption, engagement (live products) | |
| B5 | Support tickets or contacts by topic | **Supporting evidence only, labeled.** INFERENCE: no canonical source treats ticket volume as a usability measure |
| B6 | AI features: acceptance, edit and override rates, verification behavior, rate and severity of wrong outputs | Target values UNVERIFIED; do not quote any |

Report all of it in the outcome-evidence block with a provenance grade, outside the index.

## H. Read-back templates

**Stage 5 (after clarification):**

> Here is my understanding; correct anything wrong.
> - **Product and users:** [one line each; primary persona]
> - **Top tasks and success:** [task: success definition] x3
> - **Context:** [platform, environment, stakes, stage]
> - **Review focus:** [focus; launch blockers; AI module on/off]
> - **From the sources:** [what the brief, design and comments establish]; **inferred (unconfirmed):** [list]
> - **Contradictions:** [n answered, m unresolved, each in one line]
> - **Still not assessable:** [criteria], unless you can tell me [question]
> - **Where my read differs:** [register entries where the sources or your answers and my reading diverge: what you said, what I see, why it matters]
> - **What I may have wrong:** [the assumption in my read I'm least sure of]
>
> Is that right? Where do you see it differently?

After confirmation: update evidence classes, re-open any hypothesis an answer touched, then start stage 6.

**Stage 9 (after follow-up):**

> Here are the top findings after your answers.
> 1. **[What people see and what it costs them]** (Finding [n]): seen at [where]; Severity [1-4], [critical / major / minor / cosmetic] because [how often, how much it costs, whether it repeats]; **changed by your answer:** [yes/no, how]
> (repeat for 3-5 findings)
>
> **Re-scored:** [criteria whose result moved, and why]. **Provisional:** [screens or flows, and what would trigger a re-check].
>
> Does this match what you see in use? What do you know about how often this happens, or what it costs, that I haven't seen?

## I. Challenge questions

Ask in stage 3 (the flow where the entry arose) or stage 4 from the register ([challenge.md](challenge.md)), wording adapted to the screens. One ask each; probes only when the answer leaves the point open. Each names what you saw or the user's stated position, so none is a bare opinion request. Ask CH7 once, among the first questions.

| ID | Question | Group | Ask when |
|---|---|---|---|
| CH1 | "How will you know this worked, six months after launch?" Probe: "What could rise on that measure while people are worse off?" | Goals | The brief has no success measure, or one that rewards activity over outcome |
| CH2 | "The brief asks for [A] and [B]. On [screen], [element] serves A at B's cost. When they pull apart, which wins?" Probe: "Does the design show that choice anywhere?" | Goals, Conflicts | Two goals or requirements conflict in the design |
| CH3 | "What were people doing before this design, and what made that worth changing?" Probe: "What else could have fixed that besides these screens?" | Framing | The brief names a solution but not the problem, or the design's effort sits away from the stated pain |
| CH4 | "Who uses or is affected by this product but isn't the person these screens were drawn for?" Probe: "What does [group] need here that the design doesn't give them?" | People | The card names one user group, or the design assumes one level of skill, access or role |
| CH5 | "On [screen] you chose [X] over [alternative]. What drove that?" Probe: "What would make you revisit it?" | Decisions | A decision shapes a top task and no source gives its reason |
| CH6 | "The design assumes [assumption]. What happens to someone for whom that isn't true?" Probe: "What tells you it holds for most people?" | Decisions | An implicit assumption carries a top task |
| CH7 | "Imagine this launched and six months later it hasn't worked. What's your first guess at why?" | Consequences | Once per review, among the first questions asked in stage 4 |
| CH8 | "You expect [problem] to be the main issue. What have you seen that points there?" Probe: "Which part are you most confident in, and what is that based on?" | Review focus | The user named expected problems or a focus |
| CH9 | "The brief doesn't cover [topic]. Is that out of scope, or not decided yet?" | Framing, States | A register entry under Framing or States |
| CH10 | "If this works as intended and use grows tenfold, what or who strains first?" | Consequences | The design depends on shared resources, moderation, people's attention or another team |
| CH11 | "[Element or difference] works this way on [screens or build]. Was that decided on purpose?" Probe, only on a yes: "Who decided, and what did they weigh?" | Decisions, Conflicts | A concern, drift item or baseline-against-redesign omission rests on a signal of intent: an annotation, a brief line, the same treatment on several screens, the user's words, or a missing feature repeated on three or more controls. Ask once the fact it rests on is known and before rating, in the flow where the concern arose or in stage 4 |
