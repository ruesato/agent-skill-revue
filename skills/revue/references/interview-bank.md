# Interview bank

Questions for stages 1, 2, 3, 4, 5 and 9 of [flow.md](flow.md). Criterion IDs are defined in the three criteria files and indexed in [rubric.md](rubric.md).

## A. How to run interviews

### Before asking
- **Read first, ask second.** Ask only what the brief, design, annotations, component descriptions, comments (where readable), and running build cannot answer. If a source already states or demonstrates it, quote or cite it and confirm only where needed. Treat Figma annotations, component descriptions, and design comments as unconfirmed intent (`Ud`) until verified in a build or answered.
- **Stage 4 completeness check.** Before leaving stage 4, verify that every field marked "ask in stage 4" on the context-of-use card entered the queue and was asked.
- **Single-message exceptions.** Most turns ask 1-2 questions. Four steps go as one short message instead: stage 1 source and build setup (section B), stage 2 context intake or confirmation (section C), and the stage 5 and stage 9 read-backs (sections G and H3).
- **AI-specific questions.** Defined in [ai-module.md](ai-module.md) (`C-AI01`, `C-AI04`, `Q-AI1` to `Q-AI31`). Ask them only when intake turned the AI module on.

### Pacing, queue and groups
- **One or two questions per turn** (design choice, no source). Ask two only when both are short and narrow and neither would steer the answer to the other; a long or broad question goes alone. Wait for the reply before asking more.
- **The queue.** Candidate questions wait in one ranked queue (section D). Any stage may add to it; each turn takes from the top. In stage 3 the queue holds the current flow's questions; the rest wait for stage 4. A question the sources already answer never enters it. Tell the user once, when the first question is asked, that they can answer later.
- **Groups.** Ask related questions together, at most seven to a group; in stage 3 a flow is a group, split if longer. Open a group with one or two sentences on what it covers, without listing its questions. When it ends, summarize its answers in a few lines for the user to correct, in the same message that opens the next. Follow-ups triggered directly by a user's answer (e.g. a narrow probe on the same point) can sit with that item rather than waiting for another group.
- **Progress.** End each turn that asks from the queue with "(Question 5 of 12)" or "(Questions 5-6 of 12)". The total is every question in `state.md` that is not dropped; the first number is those closed or marked "answer later", plus one. Say "of 12 so far" until stage 3 is done. Leave the counter out once a tool result says the Revue progress band is on screen, and print it again if a later one says the band is off screen.

### Phrasing and recording
- **Carry the hypothesis.** Each question names what you saw and why it might matter: "I see X. That would be a problem if Y. Is Y true?"
- **One ask per question.** A question holds one ask. Probes listed with it are asked only when the answer leaves the point open; they do not count toward the cap of 7.
- **Neutral and open.** Ask what happens, not whether it is good. No leading phrasing ("don't you think", "wouldn't it be better"), no hinting at the expected answer, no scale or option list up front, no request for a rating of the design.
- **Stated concern, open question.** Say what you saw and why it might matter, then ask openly. Neutral wording means the answer is not hinted at; it does not mean hiding your view.
- **Answers and "I don't know".** An answer ends the question, and so does "I don't know". Do not press or fill the gap yourself; the criterion stays capped or not assessable, and a challenge question records "not known" as an open question for the report. One reply may answer several queued questions; map each answer to its question and do not re-ask it. Put no options or example answers in a question; if the user asks for suggestions, give examples and say they are examples, not a recommended pick.
- **Parked vs. deferred to build.** "Answer later", "will check later", or "not yet" about a fact the user must look up counts as **parked**: keep a list, re-ask each once before the stage ends (stage 4 or stage 9), and leave still-parked items unresolved (criteria stay capped at 2). When the user explicitly defers an item to a future live build ("check that once it is built"), log it directly under "Check when built" and close it in `state.md` instead of re-asking.
- **Mid-interview changes and quick-fix asks.** If the user shares a new screen mid-interview, log it as reference or confirm whether to expand scope. If the user asks for quick fixes mid-interview, give one brief labeled unscored suggestion and resume the queue.
- **Record every answer** in this form:

| Field | Content |
|---|---|
| Question ID | e.g. C-H06 |
| Answer | the user's words, shortened |
| Basis | measured data / observed sessions / recollection / belief |
| Criteria lifted | e.g. H06 reversibility: capped 2 to assessable |
| Evidence class change | e.g. U to O (stated, with basis) |
| Contradiction | resolved / unresolved / none |

## B. Source and build setup (stage 1)

Send only the items that apply, together in one short setup message before stage 2 or 3. For screenshots whose scale is not clear, ask the frame scale here; for large Figma files, confirm which pages or frames are in scope.

| ID | Question | Informs | Ask when |
|---|---|---|---|
| C-BLD1 | (If design files also exist: "Does this build implement the reviewed design, or is it the current baseline before a redesign?") "What command or local URL starts it, and what mock fixtures or error presets exist?" Probes: "Does localhost talk to any live or staging backend, analytics, or email?" "Which actions are read-only versus safe to write?" | Build intake, Fit, safety | A running web app is in scope |
| C-BLD2 | "Which signed-out and signed-in states are in scope?" Probe: "Do you have a throwaway local test account you can sign into in the browser?" | Build intake, auth states | A running web app with authentication is in scope |
| C-BLD-SCOPE | "This app has more than three core flows. Which three should get the full interactive and forced-state walk?" | Walk budget ([code-intake.md](code-intake.md)) | A running web app has more than 3 critical flows |
| C-SYS1 | "Where do the design tokens, component guidelines, and any motion rules live?" Probes: "Is dark mode or OS color-scheme following in scope?" "Are any embedded surfaces (auth, payments, maps, widgets) vendor-owned, and can you customize them?" | Fit, M01, H05 | A design system, motion system, or built app is in scope |

## C. Context interview and confirmation (stage 2)

### C1. No brief (at most 7 questions sent together)
Skip any question the sources already answer.

| ID | Exact wording | Informs | Store in |
|---|---|---|---|
| G1 | "Who uses this product, how often, and what matters about their domain expertise, language, or accessibility needs?" | H01, H05, H10, H12, L04; frequency ratings and persona passes | `context.md` |
| G2 | "What are the 1-3 most important tasks people do here, and what does success look like for each (completion, speed, tolerable mistakes)?" | H01, H02, L04; importance-3 criteria; 3-flow walk budget | `context.md` |
| G3 | "Which platforms, devices, and real-world conditions is this used in?" Probe: "Interruptions, one-handed use, or shared devices?" | H12, M03, M04, M05; context multipliers | `context.md` |
| G4 | "What stage is this product at, what is deliberately unfinished or placeholder, and what is already locked (decisions, technical limits, or vendor-owned parts)?" | Scope; Fit owners; prevents false drift challenges; whether field metrics can exist | `context.md` |
| G5 | "Which markets, accessibility bar (such as WCAG level), or legal rules apply? Does any part generate content, recommend, act for the user, or classify people using a model?" *(Skip the AI clause if stage 1 already settled it.)* | AI module on/off; H12, H13, AI02; context multipliers | `context.md` |
| G6 | "If someone gets something wrong or misreads this, what happens to them and to you?" | Risk level; persona-pass decision; context multipliers | `context.md` |
| G7 | "What do you want this review to focus on, and what would stop a launch?" Probe (if multiple variants exist): "Should I compare them or prioritize one?" | Review focus; what counts as Severity 1 (critical) | **`answers.md` only** (hold out of `context.md` and the blind first read) |

### C2. Brief exists (at most 2 questions)
Fill the card from the brief first, marking fields "intent in doc". Then ask at most two questions:

| ID | Wording | Store in |
|---|---|---|
| CF1 | "I read the brief as: [fields stated]. It leaves out [other missing fields]; I'll ask about those after reading the design. What in that is still true or changed?" *(If the brief omits top tasks or product stage/WIP, append: "Also, what are the 1-3 top tasks, and is anything deliberately unfinished or placeholder?")* | `context.md` |
| CF2 | "What should this review focus on, and what would stop a launch?" *(Append "Does any part involve AI behavior?" only if stage 1 left the AI gate unknown.)* | **`answers.md` only** (hold focus out of `context.md` and the blind first read) |

Other card fields the brief leaves empty go into the stage 4 queue, not into this step. Treat brief claims about design behavior as unconfirmed until the design or build shows them.

### C3. Reassessment of a completed review (at most 2 questions)
Pre-fill `context.md` from the prior review ([saved-review.md](saved-review.md)), then ask:

| ID | Wording | Store in |
|---|---|---|
| CF-R1 | "From the prior review, I'm carrying forward: [users, top tasks, environment, stakes, rules/AI]. What has changed since then, and is anything in this build or revision still placeholder, unbuilt, or blocked?" | `context.md` |
| CF-R2 | "What should this reassessment focus on? I also imported [N] 'Check when built' items from the prior report to verify first." | **`answers.md` only** (hold focus out of `context.md` and the blind first read) |

### Context-of-use card (complete before stage 3)

**Saved in `context.md` (safe to pass to the blind first read):**

| Field | Filled from | Note |
|---|---|---|
| Users | G1 | Primary persona marked; expertise, language, accessibility needs |
| Goals | G2 | One line |
| Top tasks | G2 / CF1 | Max 3; these get importance 3 and set the walk budget |
| Environment | G3 | Platforms, devices, conditions, interruptions |
| Success | G2 | Per task |
| Stage and constraints | G4 / CF1 / CF-R1 | Maturity, deliberate WIP/placeholders, locked or vendor-owned parts |
| Platform, rules and risk | G3, G5, G6 | Markets, WCAG/legal bar, stakes, AI module on/off |

**Saved in `answers.md` only (hold out of `context.md` and the blind first read; merge into the challenge register after the blind first read returns):**

| Field | Filled from | Note |
|---|---|---|
| Review focus and blockers | G7 / CF2 / CF-R2 | Focus areas, expected problems, launch blockers |

Mark each field "stated" (user said it) or "assumed" (you inferred it). Context multipliers apply only to stated fields.

## D. Queue ranking and stop rule (stages 3-4)

Design choice, uncalibrated. This orders questions; it produces no score. Apply it within each flow in stage 3 and again in the cross-flow pass in stage 4. In stage 4, contradictions form the first group; theme groups follow in the order of their top-ranked question, ranked inside each.

1. **Contradictions first.** Any conflict between brief, design, annotations, comments (where readable), and running build, and every register entry under Conflicts, goes first, each as its own question. Unanswered contradictions stay marked unresolved.
2. **Then challenge questions** (section E), in register rank order ([challenge.md](challenge.md)). They lift no criterion and are not dropped for that. Keep asking the next-ranked entry while it passes the materiality test and the user's answers stay substantive. Stop after two answers in a row that give no reason, fact or decision; "not known" and "answer later" are such answers. Count challenge questions only (a probe belongs to its question); contradictions and bank questions do not count. Break ties in rank by register ID. Design choice, uncalibrated.
3. **Then importance times evidence gap** (section F), tallied per candidate question:
   - Importance of each criterion the question lifts: 3 if it sits on a top task or the card shows high stakes; 2 default; 1 for peripheral screens.
   - Evidence gap: 2 if the criterion is not assessable, inferable only, or capped at 2 awaiting an answer; 1 if partly observable or only stated in a doc; 0 if observed.
   - Question priority = the sum of importance x gap over the criteria it lifts. Ask the highest first; break ties toward the question lifting more criteria. Drop questions at 0; this rule applies to this tier only.

## E. Challenge questions (stages 3-4)

Ask in stage 3 (the flow where the entry arose) or stage 4 from the register ([challenge.md](challenge.md)), wording adapted to the screens or build. One ask each; probes only when the answer leaves the point open. Each names what you saw or the user's stated position, so none is a bare opinion request. Ask `CH7` once, among the first questions in stage 4 (adapt tense for already-live products, and skip on reassessments when goals have not changed).

| ID | Question | Group | Ask when |
|---|---|---|---|
| CH1 | "How will you know this worked, six months after launch?" *(For live products: "How do you measure whether this is working today?")* Probe: "What could rise on that measure while people are worse off?" | Goals and success | The brief has no success measure, or one that rewards activity over outcome |
| CH2 | "The brief asks for [A] and [B]. On [screen], [element] serves A at B's cost. When they pull apart, which wins?" Probe: "Does the design show that choice anywhere?" | Goals and success, Conflicts | Two goals or requirements conflict in the design or build |
| CH3 | "What were people doing before this design, and what made that worth changing?" Probe: "What else could have fixed that besides these screens?" | Framing and scope | The brief names a solution but not the problem, or the design's effort sits away from the stated pain |
| CH4 | "Who uses or is affected by this product but isn't the person these screens were drawn for?" Probe: "What does [group] need here that the design doesn't give them?" | People | The card names one user group, or the design assumes one level of skill, access or role |
| CH5 | "On [screen] you chose [X] over [alternative]. What drove that?" Probe: "What would make you revisit it?" | Decisions and assumptions | A decision shapes a top task and no source gives its reason |
| CH6 | "The design assumes [assumption]. What happens to someone for whom that isn't true?" Probe: "What tells you it holds for most people?" | Decisions and assumptions | An implicit assumption carries a top task |
| CH7 | "Imagine this launched and six months later it hasn't worked. What's your first guess at why?" *(For live products: "If this change doesn't move the needle, what's your first guess at why?")* | Consequences | Once per review, among the first questions asked in stage 4 |
| CH8 | "You expect [problem] to be the main issue. What have you seen that points there?" Probe: "Which part are you most confident in, and what is that based on?" | Framing and scope (merged after first read) | The user named expected problems or a focus |
| CH9 | "The brief doesn't cover [topic]. Is that out of scope, or not decided yet?" | Framing and scope, States and edge cases | A register entry under Framing or States |
| CH10 | "If this works as intended and use grows tenfold, what or who strains first?" | Consequences | The design depends on shared resources, moderation, people's attention or another team |
| CH11 | "[Element or difference] works this way on [screens or build]. Was that decided on purpose?" *(Current-baseline mode: "[Feature or control] is in the current app, but I don't see it in the new design. Was it intentionally dropped, moved, or missed?")* Probe, only on a yes: "Who decided, and what did they weigh?" | Decisions and assumptions, Conflicts | A concern, drift item or baseline-against-redesign omission rests on a signal of intent (annotation, brief line, repeated treatment, user's words, or a missing feature repeated on 3+ controls). **Pure drift shortcut:** on design-vs-build drift with no UX-harm finding behind it, a clear directional answer ("code is definitive" or "design is definitive") settles drift direction without a who/why probe ([system-fit.md](system-fit.md)). **Half-yes:** if a yes names only who or only why, ask one brief follow-up for the missing half; a trade-off, constraint, or stakeholder review counts as a reason (a meeting date alone does not). |
| CH12 | "This view shows [typical case]. What happens with [empty or very large data / another role or permission / concurrent edits / translated or long copy]?" | States and edge cases | A States and edge cases register entry is not already covered by `C-H03`, `C-H08`, `C-H10` or observed in the build |

## F. Clarification bank (stages 3-4)

Adapt wording to the screens or build at hand and carry the hypothesis. One primary ask per entry; ask probes only when left open. `L03` has no question; `L02` rarely needs one. For AI criteria (`C-AI01`, `C-AI04`, `Q-AI1` to `Q-AI31`), see [ai-module.md](ai-module.md).

| ID | Question | Lifts | Ask when |
|---|---|---|---|
| C-H01 | "Which flows are primary and which are secondary?" Probe: "Is this new or a redesign, and what did the earlier version get wrong?" | H01 | Sources do not rank flows, or secondary features take as much room as primary ones |
| C-H02 | "For each top task, what does the user already know when starting?" Probe: "At which step do people stop or ask for help today?" | H02 | A top task spans several steps |
| C-H03 | "What happens on a slow network, failure, empty data, partial data, or timeout, and are those states designed or built?" Probe: "Which operations take over about 1 s or about 10 s?" | H03, M06 | An async action has no loading, empty or failure state drawn or reached in the build (skip states already verified live) |
| C-H04 | "What words do users use for these things?" Probe: "Is there tree-test, first-click, or search-term data?" | H04 | Labels are brand-specific, catch-all or differ from the brief's vocabulary |
| C-H05 | "Which design system, motion system, platform conventions, or competing products shape what users expect here?" | H05, Fit | Components depart from the library or platform, a custom pattern serves a common task, or no system artifact was supplied |
| C-H06 | "After someone submits, confirms, or deletes, what can actually be undone or reversed on the back end?" | H06 | A destructive or irreversible-looking action has no undo drawn, or could not be safely triggered in the build |
| C-H07 | "What validation constraints and input formats does the back end accept?" | H07 | Strict formats, repeated entry, or format hints with no accepted variants known (skip fields tested directly in a running build) |
| C-H08 | "Which error states exist, including network failures and server rejections, and can you show or trigger each?" | H08 | Only success states, or only inline validation, are drawn or reached in the build |
| C-H09 | "What does 'done' look like to the user in each flow?" Probe (or primary ask when completion is already shown): "Which moments in this flow cause the most friction or complaints?" | H09 | A flow ends with no completion state, or high-friction steps exist and user pain points are unknown |
| C-H10 | "Must users carry information between screens, sessions, or devices to finish this task?" Probe: "Where are they commonly interrupted mid-task?" | H10 | A task needs data from an earlier or other screen |
| C-H11 | "What onboarding, documentation, or support exists outside these screens?" Probe: "What do users already believe about how this works?" | H11 | No help or guiding empty states drawn or built, or the audience is new to the product |
| C-H12 | **Static sources:** "How does someone finish each flow without a mouse, and in what order do they move through it?" Probes: "Has it been tested with a screen reader or other assistive technology?" "Do icon-only buttons have accessible names?" "What happens with paste, password managers, and any CAPTCHA?" **Running build (keyboard, focus, and names verified live):** skip those asks and ask directly: "Has this been tested with a screen reader or other assistive technology, and what came up?" | H12 | Custom controls, drag/gesture input, login/CAPTCHA, icon-only buttons; or a clean running build needing assistive-technology evidence to lift from 3 to 4 |
| C-H13 | **Scarcity/timers:** "Where a timer or limited-availability message appears, what drives it?" **Signup/cancellation:** "Walk me through how someone cancels compared to how they sign up." | H13 | Timers, scarcity, upsells, subscriptions, consent or cancellation flows (ask only the branch that appears) |
| C-L01 | "How familiar are users with these options?" Probe: "Which options do people pick most (usage data)?" | L01 | A decision point offers 8 or more peer options |
| C-L02 | "Which action is primary in this view?" | L02 | Two or more actions have equal emphasis |
| C-L04 | "How often is each task done, and by novice or expert users?" Probe: "How many steps do users put up with for it today?" | L04 | A top task has avoidable steps or no shortcut for frequent use |
| C-L05 | "Which features do people use most often (analytics)?" Probe: "Is hover-intent tolerance built?" *(Skip hover-intent if tested in a running build.)* | L05 | Nested menus, 3 or more levels, or advanced features on the first screen |
| C-L06 | "Do users scan or read here?" | L06 | A text-heavy screen |
| C-L07 | "Which fields are required by the back end, a legal rule, or a payment provider?" | L07 | A form has fields the brief does not justify |
| C-M01 | "How does the design handle Increase Contrast, Reduce Transparency, and forced colors?" *(Skip forced-colors if emulated in a running build.)* | M01 | Text over imagery or translucent material, or only sampled pixels are available |
| C-M02 | "Are focus states designed, and do sticky headers, footers, or banners ever overlay focused items?" | M02 | Interactive components have no focus variant (skip if observed directly in a running build) |
| C-M03 | "What are the real hit areas of icon buttons and inline links?" Probe: "Is use mainly one-handed or two-handed?" | M03 | Small icons or links, or hit areas not drawn (skip hit-area ask if measured in a running build) |
| C-M04 | "Do you use platform text styles and dynamic type?" Probe: "What happens at 200% text size?" *(Skip 200% ask if verified in a running build.)* | M04 | Fixed type sizes, or no large-type frame |
| C-M05 | "What happens to the layout at 200% text size and at 400% zoom?" Probes: "Do any text containers have a fixed height?" "What is the intended layout or navigation at compact, medium, and expanded widths?" | M05 | One frame size, or fixed-height containers (skip 200%/320 px clipping asks if verified in a running build; still ask breakpoint/navigation intent if mobile or tablet frames are absent) |
| C-M06 | "What are the field Core Web Vitals at the 75th percentile for mobile and desktop?" Probes: "Is real-user monitoring in place?" "Are there latency budgets?" | M06 | The product (or its current baseline) is live in production (for native apps, use `C-H03` instead) |
| C-BLD3 | "[Element, link, or state] is missing or placeholder in the build ([what was observed]). Is it still in progress, blocked on another team, or intentionally cut?" | Fit, scope | A running build has stubbed links, placeholder media, missing drawn states, or unbuilt features not already declared in stage 2 |

## G. Clarification read-back (stage 5)

Send in one message after stage 4:

> Here is my understanding; correct anything wrong.
> - **Product and users:** [one line each; primary persona]
> - **Top tasks and success:** [task: success definition] x3
> - **Context:** [platform, environment, stakes, stage, locked or vendor-owned parts]
> - **Review focus:** [focus; launch blockers; AI module on/off]
> - **From the sources:** [what the brief, design, annotations/comments, running build (relationship mode, widths, reached vs. unreached states), and system artifacts establish]; **inferred (unconfirmed):** [list]; **declared WIP/placeholders:** [list, or none]
> - **Contradictions:** [n answered, m unresolved, each in one line]
> - **Still not assessable:** [criteria], unless you can tell me [question]
> - **Where my read differs:** [register entries where the sources or your answers and my reading diverge: what you said, what I see, why it matters]
> - **What I may have wrong:** [the assumption in my read I'm least sure of]
>
> Is that right? Where do you see it differently?

After confirmation: update evidence classes, re-open any hypothesis an answer touched, then start stage 6.

## H. Follow-up, outcome evidence and final read-back (stage 9)

### H1. Follow-up interview
Ask in this exact order, then re-ask any questions parked in stage 9 once, then read back the top findings (H3):

| Order | Trigger | Wording |
|---|---|---|
| 1 | Criterion still capped, partly observable, or not assessable (`X`) from an unreached state or missing answer, importance 3 | Re-ask its bank question, naming what the earlier answer or walk left open |
| 2 | Register entry of stakes 3 left unresolved because stage 4 never asked it | Ask it once. An entry answered "not known" is not re-asked |
| 3 | Two passes disagree by 2 or more severity levels | "In [flow], how often do people reach [step]? When they do, what does it cost them, and does it keep happening?" (frequency, impact, persistence) |
| 4 | Provisional measurable result | "Will [screens S] change because of [finding F]? If so, I will mark their measurable results provisional until new frames or build exist." |
| 5 | Outcome numbers offered | Section H2 |

### H2. Outcome-evidence provenance
Open with the gate: **"Has anyone used this (real product or working prototype), or only seen screens?"**
If only seen, accept no survey rating as a usability score, record expectations and any prototype task sessions, and report "no user-outcome evidence yet". Never simulate respondents or invent answers. Collect in this order: task success, per-task ease, observed problems.

For any survey metric the user offers, confirm provenance in at most two turns before interpreting:

| ID | Question |
|---|---|
| O1 | "Which instrument and version was used (and was anything modified), who and how many answered (and how were they recruited), and when was it collected?" |
| O2 | "Was a free-text 'why' collected?" Probes (ask only when relevant): "For mixed-polarity scales like SUS, were negatively worded items reverse-scored?" "If citing a benchmark or grade, which interval, benchmark, and year?" |

Then behavioral evidence:

| ID | Ask for | Note |
|---|---|---|
| B1 | Task success per top task, with the definition of success | First choice: satisfaction scores track performance only weakly |
| B2 | Time on task, steps and errors per task | |
| B3 | Observed problems: sessions observed, user types, verbatim quotes | |
| B4 | Retention, adoption, engagement (live products) | |
| B5 | Support tickets or contacts by topic | **Supporting evidence only, labeled.** INFERENCE: no canonical source treats ticket volume as a usability measure |
| B6 | AI features: acceptance, edit and override rates, verification behavior, rate and severity of wrong outputs | Only when AI module is on; skip anything already answered under `Q-AI1` or `Q-AI22`. Target values UNVERIFIED; do not quote any |

Report all of it in the outcome-evidence block with a provenance grade, outside the index.

### H3. Final read-back (stage 9)
Send in one message after follow-up:

> Here are the top findings after your answers.
> 1. **[What people see and what it costs them]** (Finding [n]): seen at [where]; Severity [1-4], [critical / major / minor / cosmetic] because [how often, how much it costs, whether it repeats]; **changed by your answer:** [yes/no, how]
> (repeat for 3-5 findings)
>
> **Re-scored:** [criteria whose result moved, and why]. **Provisional:** [screens or flows, and what would trigger a re-check].
>
> Does this match what you see in use? What do you know about how often this happens, or what it costs, that I haven't seen?
