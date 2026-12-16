# Source register

**As of 2026-11-09** (built-app/system entries checked 2026-12-01; WCAG 2.2 Understanding and practitioner explainer URLs verified 2026-12-02). Not legal advice. Report Section 15 (`Sources`) and learning guides must cite only verified URLs from this file or the criteria files.

## Reuse classes

| Class | Meaning | Rule |
|---|---|---|
| **A** Permissive | Named license or notice (WCAG, GOV.UK, USWDS, EUR-Lex, NIST, CC-BY journals) | Follow the credit terms. Prefer own wording. Imply no endorsement |
| **B** Short quotes with credit | NN/g | A few words or lines, with company, link and author. Otherwise own wording. No copied articles, figures or artwork |
| **C** Cite only | Restrictive, silent or unread terms | Cite by name, URL and date. Own words. No verbatim text, tables or anchor wording |
| **D** Pointer only | CC BY-NC-ND or BY-NC-SA (Laws of UX, Shape of AI) | Link as an index. Never copy or adapt. Cite the primary source |

- **ISO: class C, strict.** Cite by number, title and edition. Own words; no ISO text of any length.
- **Baymard: class C, link only.** Link with a fetch date. No paraphrased guidelines, figures, counts or ranges.
- Verdicts: **As-is** (cite within the stated scope), **Caveat** (cite only with the caveat), **No** (do not cite). UNVERIFIED, INFERENCE and ANALOGY labels carry into the rubric.
- **Evidence tiers (for Section 15 and learning guides):** **Standard** (normative spec or legal bar such as WCAG 2.2 AA or EU regulation), **Empirical law** (measured regularity with scope limits), **Heuristic** (established design guideline or evaluation method), **Analogy** (useful explanatory lens, never scored alone), **Rubric judgment** (uncalibrated review band).

## Time-sensitive items

Each carries an "as of 2026-11-09" date wherever cited. Re-evaluate after the Official Journal citation of EN 301 549 V4.1.1.

| Item | Status |
|---|---|
| EU AI Act Art. 50 | Applies from 2 Aug 2026. Digital Omnibus (EU) 2026/1744 moves the Art. 50(2) transition end to 2 Dec 2026; confirm 50(1), (4), (5) unchanged |
| ISO/IEC 40500:2025 (= WCAG 2.2); Fluent 2 | 40500: as-is, class A (https://www.w3.org/WAI/news/2025-10-21/wcag22-iso). Fluent: caveat, possibly stale, class C (https://fluent2.microsoft.design/accessibility) |
| EN 301 549 V4.1.1 | Published 2 Sep 2026 (WCAG 2.2 A/AA). Not binding until cited in the Official Journal; 16 Dec 2026 is a national authority's expectation (UNVERIFIED beyond that). V3.2.1 stays the cited version meanwhile |
| EU Digital Fairness Act | Sources conflict on whether a proposal exists. Do not cite |
| MCP specification | 2025-06-18 read; a newer version may supersede it |
| Other | ADA Title II dates moved to 2027 / 2028 (snippet level). FTC click-to-cancel rule vacated 8 Jul 2025 (secondary). Vercel AI Elements deprecation due end Nov 2026. axe-core 4.14.0 `target-size` may be off by default |

## Heuristics, methods, standards

| Source | URL | Verdict | Class |
|---|---|---|---|
| Nielsen's 10 heuristics (NN/g, reviewed 2024-01-30) | https://www.nngroup.com/articles/ten-usability-heuristics/ | As-is. Credit Jakob Nielsen, link the page | B |
| NN/g severity ratings (Nielsen 1994) | https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ | Adapted: 4 problem levels and 3 factors used as inspiration; reordered to engineering Severity 1 (critical) to Severity 4 (cosmetic) so 1 is worst (Nielsen's 0-4 scale puts 4 worst) | B |
| NN/g heuristic-evaluation procedure; cognitive walkthroughs | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ ; https://www.nngroup.com/articles/cognitive-walkthroughs/ | As-is | B |
| Shneiderman, Eight Golden Rules | https://www.cs.umd.edu/users/ben/goldenrules.html | As-is | C |
| Norman, Design of Everyday Things (2013) | https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/ | As-is as explanations; "two gulfs" UNVERIFIED | C |
| Tognazzini, First Principles (2014) | https://asktog.com/atc/principles-of-interaction-design/ | As-is (headings) | C |
| Bastien and Scapin (1993) | https://indico.in2p3.fr/event/18767/contributions/72167/attachments/53427/69580/RT156.pdf | Caveat: abstract says 9 criteria, contents list 8; count from contents | C |
| PURE (CHI 2016 EA paper) | https://measuringu.com/wp-content/uploads/2016/05/CHI-pure2016.pdf | As-is with the paper's numbers, not the web page's | C |
| Hertzum and Jacobsen (2001); "HE finds 30-50% of test problems" | https://doi.org/10.1207/s15327590ijhc1304_05 | Caveat: snippet level; cite the range only "as cited in the PURE paper" | C |
| LLM heuristic evaluation (CHI 2024; arXiv 2506.16345) | https://arxiv.org/abs/2506.16345 | As-is (abstract claims). Preprint 2507.02306: Caveat | C |
| ISO 9241-11:2018; 9241-110:2020; ISO/IEC 25010:2023 | https://www.iso.org/standard/63500.html ; https://www.iso.org/standard/75258.html ; https://www.iso.org/standard/78176.html | Caveat: number, title, edition only; principle names with own descriptions | C |
| Baymard Institute methodology | https://baymard.com/research/methodology | Caveat: link only. Formula unpublished, no inter-rater data | C |

## Challenge stance (used by challenge.md)

| Source | URL | Date | Verdict | Class |
|---|---|---|---|---|
| Gibbons, Design Critiques, Nielsen Norman Group | https://www.nngroup.com/articles/design-critiques/ | 2016-10-23 | As-is. Used for: feedback is objective only against agreed goals and users, so challenge the goals first. Credit NN/g and the author; link the page | B |
| Klein, Performing a Project Premortem, Harvard Business Review | https://hbr.org/2007/09/performing-a-project-premortem | 2007-09 | Caveat: the body is paywalled and was not read; cite by name and URL only, with no claims from it. The pre-mortem step is described in our own words | C |
| GOV.UK Service Standard, point 2, Solve a whole problem for users | https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem | updated 2026-01-29 | As-is. Used for: framing and whole-journey challenges. Contains public sector information licensed under the Open Government Licence v3.0 | A |
| GOV.UK Service Standard, point 5, Make sure everyone can use the service | https://www.gov.uk/service-manual/service-standard/point-5-make-sure-everyone-can-use-the-service | updated 2022-05-30 | As-is. Used for: challenges about people the design excludes. Same OGL v3.0 notice | A |
| UK Ministry of Defence (DCDC), Red Teaming Handbook, 3rd edition | https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/1027158/20210625-Red_Teaming_Handbook.pdf | 2021-06 | Caveat: Crown copyright, not OGL despite the gov.uk host. Paraphrase only (assumptions check; challenge that stays constructive). No verbatim text | C |

## Interview pacing (used by interview-bank.md; analogies, none tests an LLM interviewer)

| Source | URL | Date | Verdict | Class |
|---|---|---|---|---|
| GOV.UK Design System, Question pages | https://design-system.service.gov.uk/patterns/question-pages/ | no date shown; checked 2026-11-10 | As-is. Used for: one question per page by default, grouping when research supports it. OGL v3.0 notice | A |
| Paul, GDS, One thing per page | https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/ | 2015-07-03 | As-is. Qualitative evidence only. OGL v3.0 notice | A |
| GOV.UK Design System, Complete multiple tasks | https://design-system.service.gov.uk/patterns/complete-multiple-tasks/ | no date shown; checked 2026-11-10 | As-is. Used for: return later, any order, status per task. OGL v3.0 notice | A |
| Rosala, NN/g, 6 Mistakes When Crafting Interview Questions | https://www.nngroup.com/articles/interview-questions-mistakes/ | 2022-03-06 | As-is. Used for: compound questions burden working memory. Credit NN/g and the author | B |
| Flaherty, NN/g, Contextual Inquiry | https://www.nngroup.com/articles/contextual-inquiry/ | 2020-12-06 | As-is. Used for: ask at the moment of confusion; keep interpretations for a wrap-up | B |
| Nosek, Sriram and Umansky, PLoS One 7(5) e36771 | https://pmc.ncbi.nlm.nih.gov/articles/PMC3355147 | 2012 | Caveat: web survey volunteers; licence not confirmed, cite only | C |

## Laws and UX research

| Source | URL | Verdict | Class |
|---|---|---|---|
| Fitts, Shannon form (MacKenzie 1992); FFitts (Bi et al. 2013); NN/g Fitts's Law explainer | https://doi.org/10.1207/s15327051hci0701_3 ; https://www.yorku.ca/mack/HCI.html ; https://research.google/pubs/ffitts-law-modeling-finger-touch-with-fitts-law/ ; https://www.nngroup.com/articles/fitts-law/ | As-is, **relative** difficulty only; no absolute seconds | C (papers), B (NN/g) |
| Steering law (Accot and Zhai 1997) | https://www.nngroup.com/articles/steering-law/ | As-is, constant-width form | B |
| Hick-Hyman; Larson and Czerwinski 1998; Scheibehenne et al. 2010 (choice-overload meta-analysis); NN/g Simplicity vs. Choice | https://doi.org/10.1145/274644.274649 ; https://doi.org/10.1086/651235 ; https://www.nngroup.com/articles/simplicity-vs-choice/ | Caveat: narrow scope; Scheibehenne mean effect near zero; never "keep to 7" | C (papers), B (NN/g) |
| Keystroke-level model (1980) | https://doi.org/10.1145/358886.358895 | Caveat: operator values secondary; relative counts only | C |
| Miller 1956 | https://www.yorku.ca/pclassic/Miller/ | Caveat: recall only, not menus | C |
| Cowan 2001, about 4 chunks; NN/g Minimize Cognitive Load | https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496 ; https://www.nngroup.com/articles/minimize-cognitive-load/ | As-is | C (paper), B (NN/g) |
| Nielsen response-time limits (0.1 / 1 / 10 s) | https://www.nngroup.com/articles/response-times-3-important-limits/ | As-is; rounded | B |
| Von Restorff (Hunt 1995); Weber-Fechner; serial position | https://doi.org/10.3758/BF03214414 | Caveat: ANALOGY (perception and memory findings, not UI click findings); Weber-Fechner and serial position have no separate primary URL here | C |
| Gestalt (Wagemans et al. 2012); NN/g Proximity Principle | https://doi.org/10.1037/a0029333 ; https://pubmed.ncbi.nlm.nih.gov/22845751/ ; https://www.nngroup.com/articles/gestalt-proximity/ | As-is for principles; gap ratios are INFERENCE | C (paper), B (NN/g) |
| Information foraging (Pirolli and Card 1999); NN/g Information Scent | https://doi.org/10.1037/0033-295X.106.4.643 ; https://www.nngroup.com/articles/information-scent/ | As-is, qualitative | C (paper), B (NN/g) |
| NN/g F-pattern; progressive disclosure; aesthetic-usability; error-message guidelines | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ ; https://www.nngroup.com/articles/progressive-disclosure/ ; https://www.nngroup.com/articles/aesthetic-usability-effect/ ; https://www.nngroup.com/articles/error-message-guidelines/ | Caveat: F-pattern is descriptive, participant count UNVERIFIED; "2 levels" is observation, not law; aesthetics is a bias warning, never scored | B |
| Peak-end (Alaybek et al. 2022; NN/g Peak-End Rule); goal-gradient | https://doi.org/10.1016/j.obhdp.2022.104149 ; https://www.nngroup.com/articles/peak-end-rule/ ; https://business.columbia.edu/faculty/research/goal-gradient-hypothesis-resurrected-purchase-acceleration-illusionary-goal | Caveat: UX use of peak-end is INFERENCE; goal-gradient is ANALOGY | C (papers), B (NN/g) |
| Jakob's law (Nielsen 2000; NN/g video); Postel's law (RFC 761); Tesler's law | https://www.nngroup.com/articles/end-of-web-design/ ; https://www.nngroup.com/videos/jakobs-law-internet-user-experience/ ; https://www.rfc-editor.org/rfc/rfc761 | Caveat: explanation only, never a finding; Tesler quote UNVERIFIED | B (NN/g), C (RFC/Tesler) |
| Brysbaert 2019 (about 238 wpm) | https://doi.org/10.1016/j.jml.2019.104047 | As-is | C |
| Parhi et al. 2006, thumb targets | https://www.microsoft.com/en-us/research/?p=155150 | As-is; quote the abstract as written (internally odd) | C |
| Laws of UX | https://lawsofux.com | Index pointer only | D |

## Accessibility, platforms, benchmarks

| Source | URL | Verdict | Class |
|---|---|---|---|
| WCAG 2.2 (W3C Recommendation, current version 12 Dec 2024) | https://www.w3.org/TR/WCAG22/ ; https://www.w3.org/WAI/WCAG22/Understanding/ | As-is. See per-criterion Understanding table below. Wording of 1.4.1, 1.4.4, 1.3.5 not re-read: Caveat | A |
| COGA Note (2021); WAI-ARIA 1.2; ARIA Authoring Practices | https://www.w3.org/TR/coga-usable/ ; https://www.w3.org/TR/wai-aria-1.2/ ; https://www.w3.org/WAI/ARIA/apg/ | ARIA As-is. COGA: non-normative, no numeric thresholds. Practices: status unstated | A |
| European Accessibility Act (2019/882); EU DSA Art. 25 | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882 ; https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2065 | As-is; Art. 25 covers online platforms only | A |
| EN 301 549 V4.1.1 | https://nda.ie/news/en301549-published | Caveat: see time-sensitive items | C |
| Section 508; UK government WCAG 2.2 AA | https://www.section508.gov/manage/laws-and-policies/ ; https://www.gov.uk/service-manual/helping-people-to-use-your-service/understanding-wcag | As-is | A |
| Apple Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines/ | Caveat: iOS 44 pt default and 28 pt stated minimum, yet another page says at least 44; contrast bold row ambiguous | C |
| Apple WWDC25 session 238 and WWDC23 session 10032 (Assistive Access advice on hard-to-reverse actions) | https://developer.apple.com/videos/play/wwdc2025/238/ ; https://developer.apple.com/videos/play/wwdc2023/10032/ | Caveat: pages return 200 (checked 2026-11-10); session text known only from search snippets until the re-review reads it | C |
| Android window size classes; Material Design 3 | https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes ; https://m3.material.io/foundations/accessible-design/overview | Size classes As-is. 48 dp target: Caveat (secondary). Material grid and type scale: No (UNVERIFIED) | C |
| NN/g: Liquid Glass; scrolling and attention; form guidelines (Seckler et al. 2014); touch targets (2019) | https://www.nngroup.com/articles/liquid-glass/ ; https://www.nngroup.com/articles/scrolling-and-attention/ ; https://www.nngroup.com/articles/web-form-design/ ; https://www.nngroup.com/articles/touch-target-size/ | As-is; third-party contrast figures UNVERIFIED | B |
| GOV.UK Design System text input and error pattern | https://design-system.service.gov.uk/components/text-input/ | As-is | A |
| USWDS typography and targets | https://designsystem.digital.gov/components/typography/ | Typography As-is. Targets: Caveat (24 and 44 px both used) | A |
| Core Web Vitals | https://web.dev/articles/vitals | As-is (2.5 s, 200 ms, 0.1) | C |
| deceptive.design; NN/g Deceptive Patterns (Rosala 2023); Gray et al. 2018; Mathur et al. 2019 | https://www.deceptive.design/types ; https://www.nngroup.com/articles/deceptive-patterns/ ; https://doi.org/10.1145/3173574.3174108 ; https://arxiv.org/abs/1907.07032 | Caveat: deceptive.design is a living list (cite as Brignull and Leiser, snapshot Nov 2026); papers read at secondary level | C (list/papers), B (NN/g) |
| FTC, Bringing Dark Patterns to Light (2022) | https://www.ftc.gov/reports/bringing-dark-patterns-light | Caveat: read at differing depth | A |

### WCAG 2.2 Understanding links (verified 2026-12-02, Class A)

Use these verified per-criterion Understanding pages in Section 15 and learning guides instead of guessing W3C slugs:

| Criterion | Level | Criteria in Revue | Understanding URL |
|---|---|---|---|
| 1.3.1 Info and Relationships | A | H12 | https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html |
| 1.4.1 Use of Color | A | H12 | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| 1.4.3 Contrast (Minimum) | AA | M01 | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| 1.4.4 Resize Text | AA | M04, M05 | https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html |
| 1.4.8 Visual Presentation | AAA | M04 | https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html |
| 1.4.10 Reflow | AA | M05 | https://www.w3.org/WAI/WCAG22/Understanding/reflow.html |
| 1.4.11 Non-text Contrast | AA | M02 | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| 1.4.12 Text Spacing | AA | M05 | https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html |
| 2.1.1 Keyboard | A | H12 | https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html |
| 2.2.2 Pause, Stop, Hide | A | Motion safety | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html |
| 2.3.1 Three Flashes or Below Threshold | A | Motion safety | https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html |
| 2.3.3 Animation from Interactions | AAA | Motion safety | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html |
| 2.4.3 Focus Order | A | H12 | https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html |
| 2.4.6 Headings and Labels | AA | H12 | https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html |
| 2.4.7 Focus Visible | AA | M02 | https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html |
| 2.4.11 Focus Not Obscured (Minimum) | AA | M02 | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html |
| 2.5.5 Target Size (Enhanced) | AAA | M03 | https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html |
| 2.5.7 Dragging Movements | AA | H12 | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html |
| 2.5.8 Target Size (Minimum) | AA | M03 | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| 3.2.6 Consistent Help | A | H05 | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html |
| 3.3.7 Redundant Entry | A | H07 | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html |
| 3.3.8 Accessible Authentication (Minimum) | AA | H12 | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html |
| 4.1.2 Name, Role, Value | A | H12 | https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html |

## AI-native (used by the AI module)

| Source | URL | Verdict | Class |
|---|---|---|---|
| Microsoft HAX, 18 guidelines (CHI 2019) | https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/ | As-is (titles). Phase grouping is INFERENCE | C |
| Weisz et al., CHI 2024 | https://arxiv.org/abs/2401.14484 | As-is | C |
| Apple HIG Generative AI; Machine Learning | https://developer.apple.com/design/human-interface-guidelines/generative-ai | Generative As-is. Machine Learning: Caveat, partly read | C |
| Google PAIR guidebook v2; Salesforce agentic patterns | https://pair.withgoogle.com/guidebook-v2/ ; https://architect.salesforce.com/fundamentals/agentic-patterns | Caveat: PAIR generative update unverified; Salesforce undated | C |
| IBM Carbon for AI (updated 12 Aug 2026) | https://carbondesignsystem.com/guidelines/carbon-for-ai/ | As-is; docs text has no stated license | C |
| Anthropic: effective agents (Dec 2024); safe-agents framework (Aug 2025); computer-use docs; autonomy study (Feb 2026) | https://www.anthropic.com/engineering/building-effective-agents ; https://www.anthropic.com/research/measuring-agent-autonomy | Effective agents: Caveat (tooling changed). Safe agents, computer use: As-is. Autonomy: Caveat, one vendor and product; re-read before quoting numbers | C |
| OpenAI practical guide to agents; MCP tools spec | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf ; https://modelcontextprotocol.io/specification/2025-06-18/server/tools | Guide As-is. MCP: Caveat, see time-sensitive items | C |
| NN/g AI articles (hallucinations, explainable AI, error-checking, PACED, evaluation) | https://www.nngroup.com/articles/ai-hallucinations/ | As-is. ChatGPT-agent test: Caveat (n=1) | B |
| Horvitz 1999; Buçinca 2021; Vasconcelos 2023; Kim 2024 | https://doi.org/10.1145/302979.303030 ; https://arxiv.org/abs/2102.09692 ; https://arxiv.org/abs/2212.06823 ; https://arxiv.org/abs/2405.00623 | As-is (abstract claims) | C |
| Bansal 2021; Liao and Vaughan; Parasuraman and Manzey; Lee and See; Feng et al. | https://arxiv.org/abs/2006.14779 ; https://arxiv.org/abs/2306.01941 | Caveat: bibliographic level only | C |
| Tan et al., response latency (CHI 2026) | https://arxiv.org/abs/2604.06183 | Caveat: preprint, one model; never "9 s is optimal" | C |
| Shape of AI | https://www.shapeof.ai/ | Vocabulary pointer only | D |
| Magentic-UI; A2UI; Smashing agentic patterns; Vercel AI Elements | https://arxiv.org/abs/2507.22358 ; https://a2ui.org/ ; https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/ ; https://elements.ai-sdk.dev/ | Caveat: taxonomy and vocabulary only | C |
| EU AI Act (OJ 2024/1689); Digital Omnibus 2026/1744 | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744 | AI Act As-is; Omnibus Caveat. See time-sensitive items | A |
| EU code of practice on AI-content marking; C2PA 2.2 | https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content ; https://spec.c2pa.org/specifications/specifications/2.2/specs/C2PA_Specification.html | Caveat: code status unverified; C2PA UX section unread | C |
| NIST AI RMF; ISO/IEC 42001 | https://www.nist.gov/itl/ai-risk-management-framework | Caveat: interview context only; RMF under revision | A (NIST), C (ISO) |

## Survey instruments (outcome evidence)

| Source | URL | Verdict | Class |
|---|---|---|---|
| SUS scoring | https://measuringu.com/sus/ | As-is. "68 = average": Caveat, provenance conflicts; say "MeasuringU's historical mean". Curve grades: Caveat. Subscales: No | C |
| UMUX-Lite; UX-Lite; SUPR-Q; UEQ and UEQ-S | https://measuringu.com/umux-lite/ ; https://www.ueq-online.org/Material/Handbook.pdf | Caveat: vendor norms, thin independent evidence; SUPR-Q for websites only | C |
| SEQ | https://measuringu.com/seq10/ | As-is within one product; benchmark is pooled vendor data | C |
| NPS, CSAT, CES | https://measuringu.com/customer-effort-score/ | Caveat: not usability measures | C |
| HEART (Rodden et al. 2010) | https://research.google/pubs/pub36299/ | As-is as an interview scaffold | C |
| Perrig et al. 2024 | https://www.frontiersin.org/articles/10.3389/fcomp.2024.1368860/full | As-is | A (CC-BY) |

## Built-app and design-system checks (used by code-intake.md and system-fit.md)

| Source | URL | Date | Verdict | Class |
|---|---|---|---|---|
| W3C Design Tokens Community Group, Design Tokens Format Module 2025.10 (Final Report) | https://www.designtokens.org/TR/2025.10/format/ | 2025-10-28; checked 2026-12-01 | As-is for token format concepts (value, type and description properties); license terms unread, treat as cite-only | C |
| MDN Web Docs, `Document.getAnimations()` | https://developer.mozilla.org/docs/Web/API/Document/getAnimations | checked 2026-12-01 | As-is for API scope (CSS animations, CSS transitions, Web Animations); script-driven `requestAnimationFrame` motion not returned | C |
| Microsoft Playwright MCP | https://github.com/microsoft/playwright-mcp | checked 2026-12-01 | Caveat: profile (`--user-data-dir`), isolation (`--isolated`, `--storage-state`) and extension (`--extension`) options read from docs search, not tested against a running server yet; re-check before relying on exact flags | C |

## Do not cite

Card (BMJ, 2017) and Toyota-origin pages on challenge or questioning methods (neither was read at the primary source; BMJ blocked the fetch). Baymard figures, guideline set and line-length range (link the methodology page only); contents of ISO 9241-210 and ISO/IEC 25019, 9241-112, -125, -143, -171 (unchecked); Doherty 400 ms; Zeigarnik, choice overload as a rule, three-click rule, 7 plus or minus 2 for menus, Parkinson, Pareto (not scoring bases); WCAG 3.0 draft and APCA; "2026 Core Web Vitals tightening"; Cooper principles; Gerhardt-Powals wording; GitLab scorecard grades; Figma accessibility plugins; GOV.UK typography numbers; Bringhurst "45-75"; Material grid and type scale; Digital Fairness Act; NN/g "half the population" figure and "autonomy spectrum"; Smashing acceptance thresholds; "streaming feels 40-60% faster"; Atlassian, Adobe, Shopify and OpenAI product-design guidance; Kano, BUS, TIAS, HAITS, TAI-E, TAIS; LLM-simulated respondents (never).
