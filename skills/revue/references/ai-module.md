# AI-native module

Runs only when the product has AI behavior. Scored **separately** from the eight dimensions, with its own coverage. Scored in stage 6; interview questions are asked in stages 4 and 9. Never blend into the main index. Reviewed **monthly** (section 7).

**Last reviewed:** Drafted 2026-11-09; not yet reviewed.

## 1. Applicability gate (stage 1)

Ask: does model output **generate** content, **recommend**, **act** on the user's behalf, or **classify** people or items?

| State | Meaning | Action |
|---|---|---|
| **On** | Any of the four is visible in the design or stated in the brief or by the user | Run AI01-AI09. Run AI10-AI12 only if the product **acts** on the user's behalf. |
| **Off** | None, and the user confirms. AI used only to produce the design itself counts as off. | Mark the module **N/A, not zero**. Exclude it from coverage. |
| **Unknown** | Hints (sparkle icon, chat box, "suggested", "generated", auto-sorted lists) but no confirmation | Ask the goals-interview AI question once, with the markets and legal regimes that apply. If still unanswered, treat as off, list each AI-like element as an open hypothesis, and state "AI module not assessed: gate unresolved" in the report. |

Vendor models count; rule-based features do not.

## 2. Scoring rules

- **Scale 0-4.** 0 absent or contradicted. 1 acknowledged (copy, spec, comment) but not designed. 2 happy path only. 3 failure and edge states designed. 4 calibrated to risk and, per interview, tested with users. Rows below give 0, 2, 3 and 4; 1 follows the generic rule.
- **Evidence classes:** O observable. O~ partly observable, capped at 2 unless an answer lifts it. I inferable only (shown, not scored). X not assessable. Ud intent stated in a doc: context only, never proof of behavior. Columns are Figma / screenshots / doc; dedicated live-build checks for AI criteria are planned for a later update, so score observed rendered UI behavior where visible.
- **Cap 2:** rows marked "Cap 2" need interview evidence for 3-4. Other rows can reach 4 from the design, except anchor elements marked (U), which need the named question.
- **Tag each score** DESIGN, INTERVIEW or BOTH.
- **Risk scaling.** Required level rises with stakes: a drafting aid needs less gating than an agent that moves money or touches clinical, legal or financial decisions. State the stakes level used.
- **Friction at high stakes is not a usability defect.** Do not penalize review steps where the cost of error is high.
- **An explanation is judged by whether it makes checking cheaper**, not by whether it exists. A reasoning trace counts as an explanation only if the team says it reflects the real process.
- **Report:** module score and coverage (scored criteria over applicable criteria; AI10-AI12 leave the denominator when the product does not act) as a separate block, labeled uncalibrated. Aggregation follows scoring.md.

## 3. Criteria

Source keys are defined in section 7. Evidence: Fig / Shot / Doc. Lift = question IDs (section 5) that remove the cap or unlock an anchor.

| ID | Criterion | Look at | Anchors (0 / 2 / 3 / 4) | Evidence; cap | Lift | Sources |
|---|---|---|---|---|---|---|
| AI01 | AI earns its place; non-AI path | The stated user problem; whether the core task works with AI off; why chat was chosen over another interaction | 0: no problem stated and AI blocks the core task. 2: benefit stated, no fallback. 3: fallback exists, benefit generic. 4: specific benefit backed by user evidence (U), core task works without AI, interaction choice justified | O~/O~/Ud; (U) for the evidence | C-AI01 | Apple-GenAI; NNg-Guide; PAIR |
| AI02 | AI presence and output disclosed per element | Marker on each generated item; first-contact notice; provenance or content-credential display; accessibility of the marker | 0: AI output looks like human or system content. 2: one-time or page-level notice. 3: persistent per-output marker that is not color-only. 4: 3 plus first-contact notice, provenance where relevant, and fit with the markets in scope (U) | O/O/Ud; regulatory fit (U) | Q-AI28-30 | Apple-GenAI; Carbon; AIAct50 |
| AI03 | Capabilities, limits, role and persona | Opening message, onboarding, empty state, marketing copy; tone and persona | 0: overpromises or implies feelings or human judgment. 2: generic disclaimer or friendly persona. 3: specific scope, example asks, limits up front. 4: scope, limits and expected quality stated in context; neutral tone for factual work; persona only with a purpose | O/O/Ud; claim accuracy and sycophancy testing (U) | Q-AI6, Q-AI26, Q-AI31 | HAX; Weisz24; NNg-Explain |
| AI04 | Help users specify intent and scope | Prompt entry: examples, templates, modes, parameters; clarifying questions | 0: blank box on a task that needs structure. 2: example prompts only. 3: examples plus structured controls. 4: 3 plus clarifying questions when stakes or ambiguity are high (drawn, or answered) | O/O/I | C-AI04 | NNg-Paradigm; Apple-GenAI; Weisz24 |
| AI05 | Invocation, dismissal, correction, revert, feedback | Dismiss, edit, regenerate, undo, compare; original recoverable; feedback controls and stated consequence | 0: no dismiss or edit path, or no feedback path. 2: accept or reject only; thumbs with no stated effect. 3: edit, regenerate, undo, alternatives; feedback categories. 4: targeted edits, original recoverable, corrections acknowledged; feedback with reasons, a stated consequence, applied and kept (U) | O/O~/I | Q-AI23 | HAX; Apple-GenAI; Carbon |
| AI06 | Uncertainty expressed so it changes behavior | Per-output signals; wording; footer disclaimers; numeric confidence | 0: uniform confidence. 2: constant "can make mistakes" footer. 3: contextual flags tied to outputs. 4: 3 plus evidence the signal changes verification (U). A percentage from an uncalibrated model is a defect | O~/O~/I; **Cap 2** | Q-AI3, Q-AI25 | Kim24; NNg-Halluc; Weisz24 |
| AI07 | Verification support and appropriate reliance | Citations at the claim and where they open; review, compare or source-check steps on high-stakes output | 0: unsourced or decorative citations; high-stakes output shown as final. 2: appended source list, or a disclaimer alone. 3: inline citations opening the supporting passage; review step in high-stakes flows. 4: 3 plus validity checked, backfire tested, low-stakes tasks not slowed (U) | O~/O~/I; **Cap 2** | Q-AI4, Q-AI22, Q-AI25 | Vasconcelos23; Bucinca21; NNg-Explain |
| AI08 | Graceful failure, scoping under doubt, escalation | Refusal, timeout, empty, off-topic and error states; handoff to a human or non-AI path | 0: undesigned (blank, endless spinner, raw error). 2: generic error. 3: specific recovery guidance; narrower or degraded output when unsure. 4: 3 plus an escalation path that carries context, failure modes drawn from observed data (U) | O if drawn, else X / O~ / I; **Cap 2** | Q-AI2, Q-AI5, Q-AI21 | HAX; PAIR; Apple-GenAI |
| AI09 | Memory, personalization, data use, consent | Memory view, edit, delete; personalization off switch; what is sent where; training use; retention | 0: silent memory, or data silently sent and used for training. 2: buried setting, or a privacy-policy link only. 3: users see, edit, delete memory and turn personalization off; just-in-time disclosure with opt-out. 4: 3 plus announced behavior changes, retention stated, UI claims match data flows (U) | O~/O~/Ud; **Cap 2** | Q-AI11-14 | Apple-GenAI; HAX; Anthropic-Safe |
| AI10 | *(agentic)* Plan and progress; plan editable before run | Plan view, step status, deviation notes, long-task indicator and notification | 0: black box with a spinner. 2: status text only. 3: step list with current status. 4: editable plan, explained deviations, completion estimate and notification for long runs (time estimates U) | O/O~/I | Q-AI8-10 | Anthropic-BEA; Anthropic-Safe; NNg-RT |
| AI11 | *(agentic)* Approval gates scaled to reversibility, consequence, data sensitivity | Which actions prompt; what the prompt says; permission tiers; data and site scope; consent actions | 0: irreversible actions (buy, delete, send, share) run unconfirmed. 2: confirm everything, or nothing. 3: gated by risk, prompt says what will happen. 4: 3 plus persistent tiered permissions, visible autonomy level, scoped access, stated prompt-injection posture, consent actions left to the human (U). Do not reward per-action prompts alone: see approval fatigue (Anthropic-Auto, vendor telemetry, context only) | O~/O~/I; **Cap 2** | Q-AI15-17 | MCP; OpenAI-Agents; Anthropic-CU |
| AI12 | *(agentic)* Interruptibility, undo, audit trail | Stop control while running; activity log legibility; undo window; record of irreversible actions | 0: cannot stop the agent or review what it did. 2: stop button, no history. 3: readable per-action log. 4: 3 plus undo or rollback with a stated window and a marked record of irreversible actions (U) | O~/O~/I; **Cap 2** | Q-AI18-20 | MCP; Anthropic-Auto; Smashing |

Gaps to state in the report: no validated thresholds for calibration, acceptance, reversion or approval frequency; no public UX guidance on multi-agent handoff; no validated questionnaire for agentic products.

## 4. Source handling

Vendor, standards and academic sources: paraphrase, no quotes. NN/g: credit and link, a few quoted words at most. EUR-Lex: cite by article. Shape of AI (https://www.shapeof.ai/, CC BY-NC-SA) is a vocabulary pointer only; no anchor depends on it. Labels VERIFIED-PRIMARY, VERIFIED-PAGE, SEARCH-ONLY, UNVERIFIED and INFERENCE are carried as recorded; never present SEARCH-ONLY or UNVERIFIED items as read.

## 5. Interview questions

These questions are defined here, not in interview-bank.md. Ask only for criteria in scope. Neutral, open wording, grouped by criterion; pace them as [interview-bank.md](interview-bank.md) section A says.

| ID | Question | Ask when | Lifts |
|---|---|---|---|
| C-AI01 | What user problem does the AI solve, with what evidence? What happens when AI is off or unavailable? | Always (gate on) | AI01 |
| C-AI04 | When does the system ask clarifying questions rather than guess? | Open-ended input on a task with real stakes | AI04 |
| Q-AI1 | What is the observed error rate on real tasks, how many inputs and repeated runs, how measured? | AI06-08 in scope | AI06, AI07, AI08 |
| Q-AI2 | What are the three worst failures seen, and what did the user see? | AI08 in scope | AI08 |
| Q-AI3 | Is model confidence calibrated? How is any High/Medium/Low label derived? | Design shows any confidence signal | AI06 |
| Q-AI4 | How often are citations wrong, missing or fabricated? Is support for the claim checked? | Design shows citations | AI07 |
| Q-AI5 | What does the UI do on refusal, timeout, empty or off-topic output? | States not drawn | AI08 |
| Q-AI6 | Has sycophancy been tested (a correct answer dropped under pushback)? | Conversational output, factual or advisory | AI03 |
| Q-AI7 | Which model and version, and what changes on upgrade? Are users told? | Always when on | AI06, AI07, AI08 |
| Q-AI8 | Time to first output and total time, median and slow tail? | Agentic, or any visible wait | AI10 |
| Q-AI9 | Is any delay added on purpose? Is that disclosed? | Pacing or typing animation seen | AI10 |
| Q-AI10 | Longest task? What happens if the user leaves or the session expires? | Agentic | AI10 |
| Q-AI11 | What data goes to which model provider, and for how long is it kept? | AI09 in scope | AI09 |
| Q-AI12 | Is user content used for training or evaluation? Is opt-out real and tested? | AI09 in scope | AI09 |
| Q-AI13 | What does memory store? Can users see, edit, delete it? Shared devices? | Memory or personalization | AI09 |
| Q-AI14 | Where does processing run (device or server), and does the UI say so? | AI09 in scope | AI09 |
| Q-AI15 | Which actions can the agent take, and which are irreversible? | Agentic | AI11 |
| Q-AI16 | Default permission mode? Do users change it? Do they approve without reading? | Approval prompts shown | AI11 |
| Q-AI17 | What attacker-writable content can the agent read, and what stops instructions in it being followed? | Agent reads web, email or documents | AI11 |
| Q-AI18 | Can each action be undone? Window length? Who tested it? | Agentic | AI12 |
| Q-AI19 | Is there an audit log? Who can read it, for how long? | Agentic | AI12 |
| Q-AI20 | Rules for multi-agent handoff and who is accountable at each step? | More than one agent | AI12 |
| Q-AI21 | When does the system escalate to a human, with what context? | Escalation drawn or claimed | AI08 |
| Q-AI22 | Who reviews outputs before they reach third parties, and how often do they override? | Output leaves the product | AI07 |
| Q-AI23 | What happens to feedback, how fast, and has it changed outputs? | Feedback control shown | AI05 |
| Q-AI24 | How is unfavorable feedback on safety-relevant output handled? | Stakes are high | AI05 |
| Q-AI25 | Have disclaimers, uncertainty labels or friction steps been tested for effect on behavior, including backfire? | AI06 or AI07 anchor 4 | AI06, AI07 |
| Q-AI26 | What did users believe the system could do before and after use? | AI03 | AI03 |
| Q-AI27 | Evaluated across user groups (non-native speakers, assistive-tech users, domain novices)? | Stakes are high | AI03, AI06, AI07 |
| Q-AI28 | EU users? Provider or deployer under the AI Act? | Markets unknown or include the EU | AI02 |
| Q-AI29 | Is generated audio, image, video or text marked machine-readably? When was the system first placed on the market (before or after 2 Aug 2026)? | EU exposure and generated media or text | AI02 |
| Q-AI30 | Is generated content published to inform the public, and is there human editorial review? | Public-facing generated text | AI02 |
| Q-AI31 | Which capability claims appear in copy and onboarding, and what supports each? | Marketing or onboarding copy in scope | AI03 |

## 6. As-of notes (time-sensitive)

As of 2026-11-09. Treat these as provisional and say so in the report.

- **EU AI Act Art. 50** (Regulation (EU) 2024/1689): applies from 2 Aug 2026 (VERIFIED-PRIMARY, EUR-Lex). Digital Omnibus Regulation (EU) 2026/1744 gives generative systems already on the market before that date until **2 Dec 2026** to meet Art. 50(2) machine-readable marking (VERIFIED-PRIMARY). That is 23 days from this date. No change to 50(1), (3), (4), (5) was found, but not every amending provision was read: confirm before asserting (UNVERIFIED). Code of Practice on marking AI-generated content (published 10 Jun 2026, voluntary): adequacy and the Commission's Art. 50 guidelines status UNVERIFIED. Flag scope, do not adjudicate; not legal advice.
- **MCP tools specification**: wording quoted from version 2025-06-18; a newer version may supersede it (UNVERIFIED).
- **Re-evaluation trigger:** re-evaluate AI02 anchors, Q-AI28-30 and the MCP-based anchors in AI11-AI12 after the Official Journal citation of the harmonized standard (EN 301 549, the accessibility standard; its link to Art. 50(5) is INFERENCE). Until then, ship with these notes.

## 7. Sources and monthly review

**Monthly checklist.** For each row: open the page, confirm the date or version, note any change, and update affected anchors, questions and as-of notes. Then update the "Last reviewed" line. Next due 2026-12-09; adjust cadence if the pace of change warrants.

| Key | Source (URL) | Date as recorded; label | Monthly check |
|---|---|---|---|
| HAX | Amershi et al., Guidelines for Human-AI Interaction, CHI 2019. https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/ ; library https://www.microsoft.com/en-us/haxtoolkit/library/ | May 2019; VERIFIED-PAGE. Phase grouping G1-2 / 3-6 / 7-11 / 12-18 is INFERENCE | New generative-AI library entries |
| Weisz24 | Weisz et al., Design Principles for Generative AI Applications, CHI 2024. arXiv 2401.14484 | 2024; VERIFIED-PAGE | Follow-ups, erratum |
| Apple-GenAI | Apple HIG, Generative AI. https://developer.apple.com/design/human-interface-guidelines/generative-ai (ML page: .../machine-learning) | Retrieved 2026-11-06; VERIFIED-PRIMARY, page date UNVERIFIED; ML page only partly read | Page date; read rest of ML page |
| PAIR | Google People + AI Guidebook v2. https://pair.withgoogle.com/guidebook-v2/ | 8 May 2019, updated 18 May 2021; VERIFIED-PAGE | Whether the generative-AI update is live (UNVERIFIED) |
| Carbon | IBM Carbon for AI. https://carbondesignsystem.com/guidelines/carbon-for-ai/ | Updated 12 Aug 2026; VERIFIED-PAGE | Updated date; Beta items |
| NNg-Guide | NN/g, Designing AI Products and Features: Study Guide. https://www.nngroup.com/articles/designing-ai-study-guide/ | 18 Sep 2026; VERIFIED-PAGE | New AI articles in the index |
| NNg-Paradigm | NN/g, AI: First New UI Paradigm in 60 Years. https://www.nngroup.com/articles/ai-paradigm/ | 18 Jun 2023; cite the paradigm claim only, not its population estimate | Superseding articles |
| NNg-Halluc | NN/g, AI Hallucinations: What Designers Need to Know. https://www.nngroup.com/articles/ai-hallucinations/ | 7 Feb 2025; VERIFIED-PAGE | Revisions |
| NNg-Explain | NN/g, Explainable AI in Chat Interfaces. https://www.nngroup.com/articles/explainable-ai/ ; also Chatbots Discourage Error Checking (16 May 2025), https://www.nngroup.com/articles/ai-chatbots-discourage-error-checking/ | 12 Dec 2025; VERIFIED-PAGE | Revisions |
| NNg-RT | NN/g, Response Times: The 3 Important Limits. https://www.nngroup.com/articles/response-times-3-important-limits/ | Published 1993, modified 2024-01-31 (page metadata, checked 2026-11-10); classic limits, pre-LLM | None expected |
| NNg-other | NN/g Sycophancy (12 Jan 2024); eval of AI output (14 Aug 2026); PACED disclosure (25 Sep 2026); 10 chatbot guidelines (24 Apr 2026, SEARCH-ONLY snippet) | VERIFIED-PAGE except the chatbot item | Read the chatbot page before citing. The autonomy-spectrum attribution to NN/g is UNVERIFIED: do not cite |
| Kim24 | Kim et al., "I'm Not Sure, But...", FAccT 2024. arXiv 2405.00623 | VERIFIED-PAGE (abstract) | Effect holds outside the medical-question setting only if tested |
| Bucinca21 | Buçinca, Malaya, Gajos, To Trust or to Think, CSCW 2021. arXiv 2102.09692 | VERIFIED-PAGE (abstract) | None |
| Vasconcelos23 | Vasconcelos et al., Explanations Can Reduce Overreliance, CSCW 2023. arXiv 2212.06823 | VERIFIED-PAGE (abstract) | None |
| Reliance-other | Bansal et al., CHI 2021 (arXiv 2006.14779); Lee & See 2004; Parasuraman & Manzey 2010; Liao & Vaughan (arXiv 2306.01941); MSR-TR-2022-12 (report not located by search 2026-11-09; do not cite); Vorvoreanu et al., "Fostering appropriate reliance on GenAI: Lessons learned from early research", MSR-TR-2025-4, March 2025, https://www.microsoft.com/en-us/research/publication/fostering-appropriate-reliance-on-genai-lessons-learned-from-early-research/ (title and date from search; the page returned 403 to a header check) | SEARCH-ONLY, except MSR-TR-2025-4 abstract read; its three UX goals unread | Read bodies before any anchor relies on them |
| Horvitz | Horvitz, Principles of Mixed-Initiative User Interfaces, CHI 1999 | VERIFIED-PRIMARY | None |
| Anthropic-BEA | Anthropic, Building effective agents. https://www.anthropic.com/engineering/building-effective-agents | 19 Dec 2024; VERIFIED-PAGE; page says tooling has changed | Revision note |
| Anthropic-Safe | Anthropic, Our framework for developing safe and trustworthy agents. https://www.anthropic.com/news/our-framework-for-developing-safe-and-trustworthy-agents | 4 Aug 2025; VERIFIED-PAGE | Updates |
| Anthropic-Auto | Anthropic, Measuring AI agent autonomy in practice. https://www.anthropic.com/research/measuring-agent-autonomy | 18 Feb 2026; VERIFIED-PAGE; vendor telemetry, one product | Re-read the page before quoting any number |
| Anthropic-CU | Anthropic, computer-use tool docs. https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | Undated; VERIFIED-PRIMARY | Consent and injection wording |
| OpenAI-Agents | OpenAI, A practical guide to building agents. https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf | Undated; VERIFIED-PRIMARY | Newer edition |
| MCP | Model Context Protocol, tools spec. https://modelcontextprotocol.io/specification/2025-06-18/server/tools | 2025-06-18; VERIFIED-PRIMARY | Newer spec version (section 6) |
| Smashing | Smashing Magazine, Designing for Agentic AI (Yocco). https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/ | 11 Feb 2026; taxonomy only | Taxonomy changes |
| AIAct50 | Regulation (EU) 2024/1689 Art. 50, and Regulation (EU) 2026/1744. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744 | VERIFIED-PRIMARY | Section 6 items; Code of Practice https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content |
| Watch | NIST AI RMF https://www.nist.gov/itl/ai-risk-management-framework (under revision; interview use only); C2PA 2.2 (May 2025; UX section unread); FTC AI enforcement items (SEARCH-ONLY); Feng et al., Levels of Autonomy (arXiv 2506.12469, SEARCH-ONLY); Magentic-UI (arXiv 2507.22358, numbers unread); Salesforce agentic patterns; Vercel AI Elements (slated for deprecation end of Nov 2026; vocabulary only); Tan et al. on latency (arXiv 2604.06183; recorded date 9 Feb 2026 does not match the ID prefix, re-check; check CHI 2026 publication) | As labeled | Status of each; drop Vercel row after deprecation |
| Not citable | Atlassian AI guidelines, Adobe, Shopify, OpenAI product-design guidance, the Nov 2023 PAIR post | Not readable or not found | Retry; cite only after reading |

## 8. Thresholds

Few measurable thresholds exist in this field, so anchors are qualitative and score mechanisms, not numbers. The only numeric limits used are the classic response-time limits (0.1 s, 1 s, 10 s), as a prompt to check for progress indication on long waits. Unsourced thresholds, single-study effect sizes and one-vendor telemetry are not used as pass/fail criteria. Where a team reports its own numbers (error rate, override rate), record them as stated evidence with their provenance (Q-AI1).
