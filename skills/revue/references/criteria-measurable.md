# Measurable criteria (stage 8)

M01-M06. Score each 0-4, or mark it not assessable with a reason. **Mark a result provisional** on any screen or flow where stage 6 found a Severity 1-2 (critical or major) structural problem, and say what would trigger a re-check.

**Legend.** Evidence: O observable; O~ partly observable, max 2 until an answer lifts it; I inferable, not scored; X not assessable; U needs an answer; Ud stated in a doc. Generic scale when a row doesn't settle a case: 4 none, 3 cosmetic (Severity 4), 2 minor (Severity 3), 1 major on a core path (Severity 2), 0 critical/catastrophe (Severity 1). **Lift** = interview question IDs in [interview-bank.md](interview-bank.md). Thresholds carry their source; cut-offs marked "inference" have none.

**Units.** Figma units map 1:1 to CSS px, iOS pt and Android dp at 1x (inference). Divide by the frame scale before applying any threshold; ask the scale for screenshots. Never convert px to mm without the device's density.

### M01 Text contrast · AX
**Look at:** every text style against its worst-case background, including text over images, gradients and translucent materials; placeholders and captions. Compute from fills or variables; sample pixels in screenshots. **Threshold** (WCAG 1.4.3, AA): 4.5:1; 3:1 for large text (at least 18 pt, or 14 pt bold; about 24 px or 18.5 px). No rounding: 4.499:1 fails. Exempt: inactive controls, decoration, logotypes.

| Score | Anchor |
|---|---|
| 4 | Every text style passes at its worst-case background, with values cited. |
| 3 | 1-2 minor misses on secondary or large text. |
| 2 | Several mixed fails (placeholder, caption). |
| 1 | Systematic failure from a brand choice (e.g. light gray body copy). |
| 0 | Most text fails. |

Contrast you cannot determine is X, not 0. Score the WCAG 2 ratio; treat APCA as informational. For clear glass over bright content Apple suggests a dark dimming layer (about 35% opacity; figure not re-verified) [APPLE]; check Reduce Transparency and Increase Contrast variants. Evidence: Fig O · Shot O~ (sampled) · Doc X · Build O (computed styles; sampled screenshots for text over imagery). Lift: C-M01. Sources: [WCAG], [APPLE], [NNG-LG].

### M02 Non-text contrast, state and focus indication · AX
**Look at:** control boundaries, icons, selected and error states, and the focus indicator against adjacent colors; a designed focus state for each interactive type; sticky headers, footers and banners over focused items. **Thresholds:** 3:1 (1.4.11, AA); focus visible (2.4.7, AA); focus not entirely hidden by author content (2.4.11, AA). 2.4.13 Focus Appearance is AAA: aspirational, not the pass bar.

| Score | Anchor |
|---|---|
| 4 | All boundaries, icons, states and the focus indicator at 3:1 or more; a designed or implemented focus state for every interactive type; sticky elements never hide focus. |
| 3 | One category slips (e.g. one icon set or one state below 3:1). |
| 2 | Field borders or icons routinely below 3:1, or only default or implicit focus. |
| 1 | Selected or error states below 3:1 in key flows, or no focus states for custom controls. |
| 0 | Controls indistinguishable from the background, or focus removed. |

Evidence: Fig O if states are drawn, else X · Shot O~ · Doc X · Build O (live focus-visible and sticky-overlay checks). Lift: C-M02. Sources: [WCAG].

### M03 Target size and pointing efficiency · AX/TF
**Look at:** each target's smaller dimension at 1x and its gap to neighbors; the size and nearness of primary and frequent actions; separation of destructive actions. **Values:** floor 24×24 CSS px, or an undersized target whose 24 px circle meets no other target or circle (2.5.8, AA; exceptions: inline, equivalent control, user-agent, essential). Platform default: web 44 CSS px (2.5.5, AAA); iOS 44×44 pt default, 28 pt stated minimum (one Apple page conflicts with it; treat 28 pt as unverified) [APPLE]; Android 48×48 dp (reported for Material; re-check before relying on it).

| Score | Anchor |
|---|---|
| 4 | Every target at or above the platform default, with spacing; primary and frequent actions largest and nearest; destructive actions separated. |
| 3 | All at 24 px or more and at the platform minimum; most at the default. |
| 2 | A few undersized targets rescued by the spacing exception. |
| 1 | Clusters under 24 px without spacing, or undersized primary-path targets. |
| 0 | Pervasive tiny targets, or a high-harm destructive action beside a common one with no safeguard (Severity 1, critical). |

Fitts's law explains why size and distance matter; compare relative difficulty only (Shannon form), never seconds [MACK]. Plain Fitts underpredicts the difficulty of small finger targets. NN/g's physical guide (about 1 cm) needs device size. Evidence: Fig O (frame scale is readable from the frame size; hit areas often not drawn) · Shot O~ (scale unknown) · Doc X · Build O (live `getBoundingClientRect` hit areas and gaps). Lift: G3, C-M03. Sources: [WCAG], [APPLE], [MACK].

### M04 Typography and readability · AX/CF
**Look at:** body size, line height, characters per line and alignment of each text style; frames at large text sizes. **Values:** USWDS: body at least 16 px, line height at least 1.5 for longer text, most lines 45-90 characters, 66 for long text [USWDS]. WCAG 1.4.8 (AAA): at most 80 characters, not justified. iOS: 17 pt default, 11 pt minimum; let people enlarge text to at least 200% [APPLE].

| Score | Anchor |
|---|---|
| 4 | Body at least 16 px (web) or the platform default; line height at least 1.5; measure 45-80 characters, about 66 ideal; not justified; large-type frames or 200% build view show no critical truncation. |
| 3 | One value outside the range. |
| 2 | Lines of 80+ characters, tight leading, or no large-type adaptation. |
| 1 | Body under 14 px (inference) or under the platform minimum, or long text that is small, justified and fixed-size. |
| 0 | Text the primary task needs cannot be read at any supported setting. |

The 45-80 range caps USWDS's range at the WCAG 1.4.8 limit (design choice). Evidence: Fig O (text styles) · Shot O~ · Doc X · Build O (computed font sizes, line heights and rendered measure). Lift: C-M04. Sources: [USWDS], [WCAG], [APPLE].

### M05 Reflow, resize and adaptive layout · AX
**Look at:** frames per width and navigation changes between them; containers that clip under text spacing overrides or larger text. **Values:** reflow at 320 CSS px without two-way scrolling (1.4.10); tolerate line height 1.5×, paragraph spacing 2×, letter 0.12×, word 0.16× (1.4.12); text to 200% (1.4.4). Android width classes: compact under 600 dp, medium 600-839, expanded 840-1199 [ANDR]. Fluent: reflow at 400% zoom [FLU].

| Score | Anchor |
|---|---|
| 4 | Frames or verified build views for compact, medium and expanded (or 320 px) with defined navigation changes; flexible containers; no fixed-height text clipping under 200% zoom or text-spacing overrides. |
| 3 | Several widths with flexible containers; one width or navigation change unspecified. |
| 2 | Intent plausible but unspecified, or phone-only with stretching. |
| 1 | Fixed-height text containers on a core path that would clip at larger text. |
| 0 | Fixed-size containers, horizontal scrolling, or a fixed-width desktop layout on a mobile target. |

Evidence: Fig O~ (constraints, multiple frames) · Shot O~ · Doc I · Build O (320 px reflow, 200% text and WCAG 1.4.12 spacing overrides verified). Above 2 needs more frames or a build. Lift: C-M05. Sources: [WCAG], [ANDR], [FLU].

### M06 Performance and perceived speed · CF
**Look at:** design smells (large hero media above the fold, unsized media, late banners, heavy widgets); skeleton and feedback states; any reported field data. **Values:** Core Web Vitals at the 75th percentile: good LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; poor above 4.0 s, 500 ms, 0.25 [CWV]. Don't apply rumored stricter values. No 400 ms pass/fail: the Doherty threshold's source is unverified.

| Score | Anchor |
|---|---|
| 4 | Field data "good" on all three; space reserved for media; skeleton and feedback states. |
| 3 | No metric "poor", at most one "needs improvement"; media space reserved. |
| 2 | Two or more metrics "needs improvement", none "poor". |
| 1 | One metric known "poor". |
| 0 | Several metrics "poor", or "poor" on the primary task's page. |

For native apps, use Nielsen's 0.1 / 1 / 10 s limits through the interview (design choice) [NNG-RT]. Evidence: Fig X · Shot X · Doc Ud (if metrics are reported) · Build X (lab timings are labelled "lab" and stay unscored without field Core Web Vitals; observable layout-shift jank scores under H03 or H07). Without field data the criterion is not assessable (excluded); list design smells and lab timings as hypotheses for C-M06 and score only after it. Lift: C-M06. Sources: [CWV], [NNG-RT].

## Sources

| Key | Source |
|---|---|
| WCAG | WCAG 2.2, W3C Recommendation, https://www.w3.org/TR/WCAG22/, copyright W3C. Version dated 2024-12-12; Understanding docs at https://www.w3.org/WAI/WCAG22/Understanding/. |
| APPLE | Apple Human Interface Guidelines (Accessibility, Typography, Materials), pages https://developer.apple.com/design/human-interface-guidelines/accessibility, /typography and /materials (all return 200, checked 2026-11-09; page text not re-read for the dimming-layer figure in M01). |
| NNG-LG | "Liquid Glass Is Cracked, and Usability Suffers in iOS 26", NN/g, https://www.nngroup.com/articles/liquid-glass/, October 2025. |
| MACK | I. S. MacKenzie, "Fitts' law as a research and design tool in human-computer interaction", Human-Computer Interaction 7(1), 1992, https://www.yorku.ca/mack/HCI.html. |
| USWDS | U.S. Web Design System, Typography, https://designsystem.digital.gov/components/typography/, checked 2026-11-06. Public domain (CC0). |
| ANDR | Android Developers, window size classes, https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes, checked 2026-11-06. |
| FLU | Microsoft Fluent 2, Accessibility, https://fluent2.microsoft.design/accessibility, checked 2026-11-06. May be stale. |
| CWV | Google, "Web Vitals", web.dev, https://web.dev/articles/vitals, updated 2024-10-31. |
| NNG-RT | Jakob Nielsen, "Response Times: The 3 Important Limits", NN/g, https://www.nngroup.com/articles/response-times-3-important-limits/, 1993, updated 2014. |
