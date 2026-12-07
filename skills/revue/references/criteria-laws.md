# Laws and guidelines criteria (stage 7)

L01-L07. Score each 0-4, or mark it not assessable or N/A with a reason. Cite a law only as the explanation inside an observed finding; never "violates X's law".

**Legend.** Evidence: O observable; O~ partly observable, max 2 until an answer lifts it; I inferable, not scored; X not assessable; U needs an answer; Ud stated in a doc. Generic scale when a row doesn't settle a case: 4 none, 3 cosmetic (Severity 4), 2 minor (Severity 3), 1 major on a core path (Severity 2), 0 critical/catastrophe (Severity 1). Counts and ratios marked "inference" are judgment bands with no published source. **Lift** = interview question IDs in [interview-bank.md](interview-bank.md). Never a basis: Zeigarnik memory effect, choice overload as a general rule, the three-click rule, 7±2 for menus.

### L01 Choice-set design · CL
**Look at:** at each decision point, the count of equal-weight choices (nav items, CTAs, options, chips), their order or grouping, and any highlighted default.

| Score | Anchor |
|---|---|
| 4 | A clear primary option at each decision point; items grouped or ordered; no flat set of more than about 7 undifferentiated peers, unless a familiar ordered list (countries A-Z). |
| 3 | Counts acceptable; grouping partial. |
| 2 | 8-12 flat, unprioritized options. |
| 1 | More than 12, flat and unordered. |
| 0 | Many competing calls to action with no hierarchy. |

Cut-offs are inference. Hick-Hyman (choice time grows with the log of equally likely options) holds for simple reaction tasks; practice and ordering weaken it, and it does not mean "keep to 7". Large sets matter more when options are complex and preferences unclear [SGT10]: look for defaults, filters, comparison. Evidence: Fig O · Shot O · Doc X · Build O. Lift: C-L01. Sources: [LC98], [SGT10].

### L02 Visual hierarchy, emphasis and minimalism · CF/CL
Tags: Nielsen 8 Aesthetic and minimalist design. **Look at:** per view, the number of high-weight or saturated elements; one dominant primary action; whether adjacent hierarchy levels differ at a glance; key content within the first two screenfuls. Use a squint or grayscale test.

| Score | Anchor |
|---|---|
| 4 | Exactly one dominant primary action; secondaries subordinate; adjacent levels distinct at a glance; key content in the first two screenfuls; nothing irrelevant competes. |
| 3 | The primary action competes with one other equal-weight element. |
| 2 | Two or three equally emphasized actions. |
| 1 | Emphasis spread across many elements, or adjacent levels hard to tell apart. |
| 0 | No hierarchy, or emphasis on non-task elements (ads, decoration). |

Treat the fold as soft: NN/g measured about 57% of viewing time above it and 74% within the first two screenfuls (2018, 120 participants) [NNG-S]. Von Restorff (distinct items are remembered) and Weber's law (noticeable change scales with the base) are analogies for UI [HUNT]. Evidence: Fig O · Shot O · Doc X · Build O. Lift: rarely needed; C-L02. Sources: [NNG-H], [NNG-S], [HUNT].

### L03 Grouping and alignment · CF
**Look at:** gaps within groups versus between groups (auto-layout values), containers, alignment, label-to-field distance, spacing scale.

| Score | Anchor |
|---|---|
| 4 | Proximity, containers and alignment express relationships; labels bind to their own field; consistent spacing scale. |
| 3 | One ambiguous grouping. |
| 2 | Inconsistent spacing; some labels equidistant between two fields. |
| 1 | Groups unclear across the view. |
| 0 | Equal spacing everywhere; no grouping cue. |

No published gap ratio exists; a between-to-within ratio of about 1.5-2 is inference, a prompt to look, not a pass line. Evidence: Fig O (auto-layout) · Shot O~ · Doc X · Build O (computed spacing). Lift: none. Sources: [WAG12], [BS].

### L04 Task efficiency and flexibility · TF
Tags: Nielsen 7 Flexibility and efficiency of use; minimal actions [BS]. **Look at:** each top task as an operator string (taps, keystrokes, pointing moves, decisions, waits); avoidable steps; defaults; shortcuts and bulk actions; decisions the system could make itself.

| Score | Anchor |
|---|---|
| 4 | Top tasks take the fewest steps the domain allows; defaults prefilled; shortcuts or bulk actions for frequent users, novice path intact. |
| 3 | One avoidable step. |
| 2 | 2-3 avoidable steps. |
| 1 | 4+ avoidable steps, or a mandatory detour. |
| 0 | The task cannot be completed, or needs backtracking. |

Report operator counts and relative differences between variants, never seconds [KLM]. Step thresholds and "fewest the domain allows" (judged against comparable products) are inference. Tesler's maxim (complexity moves, it doesn't vanish) may explain a tally of decisions pushed to users. Evidence: Fig O (prototype) · Shot O~ · Doc X · Build O (live operator counts). Lift: G2, C-L04. Sources: [KLM], [NNG-H], [BS].

### L05 Navigation structure, depth and disclosure · LD
**Look at:** core versus advanced split; disclosure levels; flyout depth, row height and diagonal tolerance; current-location indicator; dead ends.

| Score | Anchor |
|---|---|
| 4 | Core features shown by default, advanced behind a labeled affordance; at most two disclosure levels; at most one flyout level, tall rows, tolerant path; current location visible; no dead ends. |
| 3 | Good split, one extra level. |
| 2 | Advanced mixed with core on the first screen, or two flyout levels with narrow rows. |
| 1 | A required step hidden behind disclosure, three or more levels, or hover paths under 24 px that need precision. |
| 0 | Critical information or a key task cannot be reached through the navigation. |

The two-level limit is an NN/g guideline based on observation [NNG-PD]. The steering law applies only to nested menus, sliders and narrow tracks; otherwise that part is N/A [NNG-SL]. The 24 px path cut-off borrows the WCAG target floor (inference). Evidence: Fig O~ (hover-intent behavior X) · Shot O~ · Doc I · Build O (live menus, hover-intent and navigation depth). Lift: C-L05. Sources: [NNG-PD], [NNG-SL], [LC98].

### L06 Scannability of text content · CL
N/A for UIs with little text. **Look at:** headings that lead with meaningful words; chunking; key points in the first two paragraphs; lists, bold keywords, informative link text.

| Score | Anchor |
|---|---|
| 4 | Meaningful, front-loaded headings; chunked content; key points in the first two paragraphs; informative links. |
| 3 | Good headings; some long paragraphs. |
| 2 | Generic or sparse headings. |
| 1 | Long blocks of unformatted text. |
| 0 | A wall of text with the key information buried. |

The F-pattern is a failure NN/g observed on unformatted text, not a layout rule; don't score "put key content top-left" [NNG-FP]. For length budgets, adults read English non-fiction silently at about 238 words per minute [BRYS]. Evidence: Fig O · Shot O · Doc O · Build O. Lift: C-L06. Sources: [NNG-FP], [BRYS].

### L07 Form structure and checkout friction · TF/CE
N/A without forms. **Look at:** column layout; label position and persistence; placeholder use; optional-field marking; requirements stated before entry; whether each field has a stated need; for commerce, total cost before payment.

| Score | Anchor |
|---|---|
| 4 | Single column; visible labels above fields; no placeholder as label; optional fields few and marked; requirements stated up front; every field justified by a stated need; for commerce, total cost shown before payment. |
| 3 | One lapse. |
| 2 | Two or three lapses, or fields the task doesn't need. |
| 1 | Unneeded fields plus inline-only or vanishing labels and no specific error text, or placeholder-only labels with color-only errors and unneeded fields together. |
| 0 | The form cannot be completed or submitted with the information the user has (for example, errors the user cannot perceive block submission). |

No field-count threshold (no citable source). Guideline-compliant forms were submitted error-free on the first try 78% of the time versus 42% (Seckler et al., CHI 2014, one-try submissions; as reported on the NN/g page, not checked against the paper) [NNG-F]. Total cost before payment is our own conclusion, consistent with H13. Evidence: Fig O · Shot O · Doc I · Build O (live labels, validation and submission). Lift: C-L07. Sources: [NNG-F], [GOVUK].

## Sources

| Key | Source |
|---|---|
| LC98 | Larson, Czerwinski, "Web page design: implications of memory, structure and scent for information retrieval", CHI 1998, https://www.microsoft.com/en-us/research/publication/web-page-design-implications-memory-structure-scent-information-retrieval/. |
| SGT10 | Scheibehenne, Greifeneder, Todd, choice-overload meta-analysis, J. Consumer Research 37(3), 2010, https://doi.org/10.1086/651235. Mean effect near zero. |
| NNG-H | Jakob Nielsen, "10 Usability Heuristics for User Interface Design", NN/g, https://www.nngroup.com/articles/ten-usability-heuristics/, 1994, last reviewed 2024-01-30. Used with credit to Jakob Nielsen. |
| NNG-S | "Scrolling and Attention", NN/g, https://www.nngroup.com/articles/scrolling-and-attention/, 2018 study. |
| HUNT | Hunt, "The subtlety of distinctiveness: what von Restorff really did", Psychonomic Bulletin & Review 2(1), 1995, https://doi.org/10.3758/BF03214414. |
| WAG12 | Wagemans et al., "A century of Gestalt psychology in visual perception: I", Psychological Bulletin 138(6), 2012, https://pubmed.ncbi.nlm.nih.gov/22845751/. |
| BS | Bastien, Scapin, "Ergonomic Criteria for the Evaluation of Human-Computer Interfaces", INRIA RT-0156, May 1993, https://indico.in2p3.fr/event/18767/contributions/72167/attachments/53427/69580/RT156.pdf. |
| KLM | Card, Moran, Newell, "The keystroke-level model for user performance time with interactive systems", Communications of the ACM 23(7), 1980, https://doi.org/10.1145/358886.358895. |
| NNG-PD | Jakob Nielsen, "Progressive Disclosure", NN/g, https://www.nngroup.com/articles/progressive-disclosure/, 2006-12-03. |
| NNG-SL | Page Laubheimer, "Accot-Zhai Steering Law: Implications for UI Design", NN/g, https://www.nngroup.com/articles/steering-law/, 2019, last reviewed 2024-08-07. |
| NNG-FP | "F-Shaped Pattern of Reading: Misunderstood, But Still Relevant", NN/g, https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/, published 2017-11-12, modified 2026-08-19 (page metadata, checked 2026-11-10). |
| BRYS | Brysbaert, adult silent reading rate meta-analysis, Journal of Memory and Language 109, article 104047, 2019, https://doi.org/10.1016/j.jml.2019.104047. |
| NNG-F | "Website Forms Usability: Top 10 Recommendations", NN/g, https://www.nngroup.com/articles/web-form-design/, published 2016-05-01, modified 2024-10-24 (page metadata and the 78% / 42% figures checked 2026-11-10). |
| GOVUK | GOV.UK Design System, Text input, https://design-system.service.gov.uk/components/text-input/, checked 2026-11-06. Open Government Licence v3.0. |
