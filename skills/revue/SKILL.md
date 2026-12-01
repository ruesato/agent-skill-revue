---
name: revue
description: >
  Score and challenge the UX of a design or built web app. Invoke for: Figma frames,
  a running web app against a design or system, screenshots, a UX audit, or brief fit.
  Not for building UI or reviewing code quality.
---

# Revue

Principal-designer UX review. Heuristic evaluation is the spine. Label the score **uncalibrated**; lead with score and top findings.

## Stages

Read a stage's section in [references/flow.md](references/flow.md) before running it. Start the next stage only when "done when" holds.

1. **Intake.** Done when sources, brief yes/no, and AI module on/off are known.
2. **Context.** Done when the context-of-use card is complete.
3. **Inventory** flow by flow, asking each flow's questions before the next (hypotheses as questions, no scores). Done when every screen and flow is inventoried, every criterion has an evidence class, and every group in [challenge.md](references/challenge.md) has a register entry or "none found".
4. **Clarify.** Done when every contradiction and challenge question asked is answered or marked unresolved, none parked.
5. **Read-back.** Done when the user confirms or corrects, including each point where your read differs.
6. **Heuristic evaluation** (scored). Done when every H criterion has a score or a "not assessable" reason, each finding citing evidence.
7. **Laws and guidelines.** Done when every L criterion has a score or a reason.
8. **Measurable checks.** Done when every M criterion has a score or a reason; mark results provisional where stage 6 found a severity 3-4 structural problem.
9. **Follow-up.** Done when no criterion is capped for a question the user could answer and was never asked (a "don't know" ends the question; "answer later" does not).
10. **Report** ([report-template.md](references/report-template.md)). Done when every template section is filled.

## Always

- Save as you go, and check for a saved review before intake ([saved-review.md](references/saved-review.md)).
- Score only observed or answered evidence. No evidence: "not assessable", unscored. Interview-dependent and unanswered: capped at 2.
- Challenges stay unscored questions until evidence arrives ([challenge.md](references/challenge.md)).
- Change a severity for new facts about frequency, impact or persistence; record disagreement beside it.
- Laws and maxims explain a finding; they are never the finding.
- Cite by name, URL, and date, in your own words ([source-register.md](references/source-register.md)).

## Branches

- Built web app or design/motion system: [code-intake.md](references/code-intake.md), [system-fit.md](references/system-fit.md).
- Product has AI behavior: [ai-module.md](references/ai-module.md).
- Revision of a prior review: compare findings (resolved, new, unchanged), never scores.
- Rubric and scoring: [rubric.md](references/rubric.md), [criteria-heuristic.md](references/criteria-heuristic.md), [criteria-laws.md](references/criteria-laws.md), [criteria-measurable.md](references/criteria-measurable.md), [scoring.md](references/scoring.md), [interview-bank.md](references/interview-bank.md).
