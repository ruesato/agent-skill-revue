# Challenge

How to review as a principal designer: question the goals, framing, decisions and gaps behind a design, not only its screens. Used in stages 2-6, 9 and 10 of [flow.md](flow.md). Challenges are unscored; scoring follows [scoring.md](scoring.md) alone.

## Stance

Challenge what you see at risk, grounded in the sources or the user's answers. Treat the user as a peer who knows things you don't: you bring breadth and an outside view; they bring context. Put uncertainty in the basis label, not in softened wording, and follow [writing.md](writing.md) in conversation turns. A principle or law explains a challenge; it is never the challenge.

Write every challenge in four parts:
1. **Seen:** the element, screen, doc line or answer, with its basis.
2. **Stake:** who it affects and what it costs them or the product.
3. **Question:** one ask the user can answer.
4. **Settles it:** the answer or evidence that would show the design is fine as drawn.

Example: "The booking form requires an attendee count [O, booking screen]. For someone booking between meetings, that makes the 30-second target [Ud, brief] hard to hit. How often do people know the headcount when they book? If most bookings are recurring meetings with known groups, the field costs little."

## Basis

Label each entry with an evidence class from [rubric.md](rubric.md) (O, O~, Ud, U, I) or **J**, reviewer judgment: a concern from design experience that nothing in this design confirms yet. J is report-only and never scored; at most two J entries reach the report.

## Groups

In stage 3, check every group. Each gets at least one register entry or the line "none found".

| Group | Look for |
|---|---|
| Goals and success | Goals that pull against each other; success measures that could rise while users do worse; goals with no measure |
| People | Users the design doesn't draw: occasional, new, expert, delegates acting for someone, disabled people, people offline or on poor connections, other languages, people affected who never use it |
| Framing and scope | What the design solves versus what was asked; the journey before and after these screens; what the brief leaves out |
| Decisions and assumptions | Choices with no stated reason; reasons that don't follow; claims with no source; implicit assumptions (words like "always", "typically", "users know"): how valid each is, and what breaks if it is wrong; choices with a signal of intent (an annotation, a brief line, the same treatment on several screens, or the user's own words such as "intentional"): ask whether they were decided on purpose. A missing feature is a signal only when it repeats on three or more controls |
| Conflicts | Brief against design; requirement against requirement; screen against screen (same label, different behavior); flow against flow; design against build (including features present in a current-baseline build that are absent or changed in a new design); an answer against the design or build |
| States and edge cases | Extreme data (none, one, thousands, very long); permissions and roles; concurrent use; interruption and resume; outages of anything the design depends on; first use versus hundredth use; dates and time zones; translated and long content. Loading, error, empty, focus and reflow stay with their criteria (missing = X) and also get an entry here so the report asks for them |
| Consequences | What people do differently if the design works, and whether that undoes a goal; what it makes easy that should be hard (destructive, costly, irreversible); what it makes hard that should be easy; misuse; what strains first at ten times the use |

## Steelman, then strain

For each decision that shapes a top task and each goal in the brief, write the strongest case for it first: what it gets right and for whom. Then name where it strains. When you cannot state a strong case, ask for the reason before challenging.

## Pre-mortem

At the end of stage 3, assume the design shipped and six months later it has failed: people avoid it, make costly mistakes, or the goal moved the wrong way. Write the three likeliest causes. Each cause that points to something in the inventory becomes a register entry; drop the rest.

## Register

| ID | Group | Seen (basis) | Stake | Question | Settles it | Status |
|---|---|---|---|---|---|---|
| C1 | … | … | … | … | … | open |

Status: **open**, **asked**, **holds** (the answer supports the design), **finding** (now O or U evidence on a criterion, whatever the answer; score it under scoring.md and link the finding ID), **pushback** (answered; the concern stands and nothing seen confirms it as a defect; a defect you can see is a finding, even when the user places the fix elsewhere), **unresolved** (no answer, or "not known"), **dropped** (the answer removed the stake), **decided** (the user says the choice was made on purpose; record who decided and what they weighed).

A challenge that became a finding appears once, as the finding.

**Decided on purpose.** When a concern, drift item or baseline-against-redesign omission rests on something that looks deliberate, ask CH11 before rating it. A yes that names who decided and gives a reason (a trade-off, constraint, or process such as "explored options with stakeholders" counts if it names who; a meeting date alone does not) makes the entry **decided**: a recorded decision. If a yes gives only who or only why, ask one brief follow-up for the missing half; if still missing, close as **unresolved**. On pure design-vs-build drift with no UX-harm finding behind it, a clear directional answer such as "code is definitive" or "design is definitive" settles the drift direction without needing a separate who/why probe ([system-fit.md](system-fit.md)).
- No finding behind it (nothing observed shows harm): the entry is reported in the "Decided on purpose" block as "decided by {who}: {reason}".
- A finding behind it (observed or answered evidence on a criterion): the finding stays, with the same score and severity, and its row carries "decided by {who}: {reason}". Deciding does not lower a score or a severity; the reader sees it is settled and can choose to accept the cost. Do not repeat it in the block.

Enter the user's review focus and expected problems as entries after the blind first read ([flow.md](flow.md) stage 3). Test each against the sources and report whether the evidence supports it, points to a deeper cause, or does not show it. Focus sets the order of work; the sweep still covers every screen and flow.

Stages: build in 3, flow by flow, asking each flow's entries before the next; ask the cross-flow entries in 4 (contradictions first, then challenge questions for the top-ranked entries); read back where your view differs in 5; add what the passes surface in 6-8; close every entry in 9; report in 10.

## Ranking and limits

Keep an entry when its answer could change a top task, a goal, or a finding of Severity 3 (minor) or worse. Rank by stakes (top task, stated goal or high-stakes card field 3; other 2; peripheral 1), then by basis (O and Ud, then U and I, then J). Design choice, uncalibrated.

Interview: pace questions as [interview-bank.md](interview-bank.md) section A says, and keep going while the next entry passes the test and answers stay substantive; stage 9 asks stakes-3 entries that stage 4 left unasked, so a limit never sends them straight to the report as open questions.

Report up to three pushbacks, five open questions and three decisions that held up; list the rest by ID in one line each.

## Strengths

Name a strength when a decision held up under a challenge or a walkthrough step: cite the element and what it protects against. Strengths go in the report's Challenges section, after the pushbacks and questions.
