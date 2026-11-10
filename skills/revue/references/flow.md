# Flow

Stage detail for `SKILL.md`. Completion criteria live in `SKILL.md`, not here.

## 1. Intake
Identify the sources: Figma (or Paper), screenshots, doc. Note whether a product brief exists. Decide whether the product has AI behavior: model output that generates, recommends, acts, or classifies. Ask the frame scale when the source is screenshots.

Read Figma through the Figma MCP when it is available, following [figma-intake.md](figma-intake.md). Without it, ask for exported frames and treat them as screenshots.

## 2. Context
- **No brief:** goals interview, at most 7 questions (goals section of [interview-bank.md](interview-bank.md)).
- **Brief exists:** 1-2 confirmation questions: what is still true, and what the user wants reviewed.

The context-of-use card holds: users, goals, top tasks, environment, success, platform and risk, and what the user wants reviewed.

## 3. Inventory
Read every source. List screens, flows, states, components, annotations, and comments (for Figma, [figma-intake.md](figma-intake.md) says how to read each). Record the evidence class per criterion from the source types present (conventions in [rubric.md](rubric.md); per-criterion classes in the criteria files). Write each concern as a hypothesis framed as a question: "I see X, which would be a problem if Y." List every contradiction between the brief and the design. Assign no scores.

## 4. Clarify
Ask in batches. Contradictions first, then the questions that would lift a criterion from "not assessable" or "capped at 2" to observed, ordered by importance times evidence gap. Keep questions neutral and open.

## 5. Read-back
Play back your understanding of the product, users, and top tasks. Update the evidence classes and re-open any hypothesis an answer touched.

## 6. Heuristic evaluation
Criteria: [criteria-heuristic.md](criteria-heuristic.md). Two passes: a heuristic sweep (Nielsen's ten heuristics and the ISO 9241-110 categories, in your own words), then a cognitive walkthrough of each key task. Add persona passes when the context card says the stakes are high. Triage structural accessibility inside both passes. Merge the passes. Rate each finding's severity from frequency, impact, and persistence, with a written rationale. When the AI module is on, score its heuristic-type criteria here ([ai-module.md](ai-module.md)).

## 7. Laws and guidelines
Criteria: [criteria-laws.md](criteria-laws.md). Apply the L criteria: choice sets, hierarchy, grouping, step counts, navigation depth, scannability, forms. Cite laws as explanations inside observable findings.

## 8. Measurable checks
Criteria: [criteria-measurable.md](criteria-measurable.md). Apply the M criteria: contrast, target size, typography, reflow, and the rest. Mark a result provisional for any screen or flow where stage 6 found a severity 3-4 structural problem, and say what would trigger a re-check.

## 9. Follow-up
Ask about remaining capped criteria, pass disagreements of two or more severity levels, and provisional items. Ask where any existing outcome metrics came from before using them (outcome-evidence section of [interview-bank.md](interview-bank.md)). Re-score what the answers affect, then read back the top findings.

## 10. Report
Follow [report-template.md](report-template.md) and [scoring.md](scoring.md). Show the index with its confidence range and the "uncalibrated" label.
