# Fit: design-to-build drift and system adherence

Defines the unscored **Fit** block of the report ([report-template.md](report-template.md)), read by both designers and developers. Run when a built web app, a design system, or a motion system is in scope; omit the sections that do not apply.

**Separate from UX score.** Adherence and drift are different questions from user harm. Nothing in this block changes the UX index. A deviation becomes a scored criterion finding **only** when it harms users on a rubric criterion (scored once in the Findings table, and cross-referenced here).

## 1. Three comparisons in one block

| Comparison | Runs when | What it answers |
|---|---|---|
| **Design against build (drift)** | Both design files and a built web app are present | Does the build match the design (or, in current-baseline mode, what does the new design drop or change compared to today's app)? |
| **Build against system** | A built web app and a design or motion system are present | Do app-owned surfaces follow the system's tokens, components and motion rules? |
| **Design against system** | Design files (e.g. Figma variables/components) and a system are present | Do the design frames follow the system's tokens and components? |

## 2. Design against build (drift)

Compare each reviewed design screen with its built counterpart at the same viewport width, and check every Figma annotation, component description, and unresolved design comment (`Ud`, [figma-intake.md](figma-intake.md)) as an assertion against the live app (treat resolved comments as historical context).

**Drift kinds:** `copy`, `layout and spacing`, `token value`, `component or variant`, `behavior`, `content`, `element missing or added`, `state`, `responsive`.

**Direction** (depends on Stage 1 relationship mode, [code-intake.md](code-intake.md)):
- **Implements design mode:**
  - `build lags design` — the build missed or diverged from the design (fix the build).
  - `design lags build` — the build is ahead or solved a missing state/width (update the design).
  - `both lag system` — neither matches the supplied system.
- **Current baseline mode** (build is current production, design is a proposed new version):
  - `in current build, absent in new design` — existing feature, state or control missing from the new design (check for unintended regression).
  - `changed from current build` — behavior, copy or structure shifted without a stated reason in the brief.

**Owner:** `design`, `system`, or `build`.

**Decided-on-purpose gate (CH11):** Before rating any drift item or baseline-vs-redesign omission that looks deliberate (an annotation, a brief note, a repeated pattern, or a clean intentional removal), ask CH11 ([challenge.md](challenge.md)): was this decided on purpose, who decided, and what did they weigh? Record confirmed answers as `decided by {who}: {reason}` so the team knows it is settled without hiding the gap. On pure design-vs-build drift with no UX-harm finding behind it, a clear directional answer such as "code is definitive" or "design is definitive" settles the drift direction without needing a separate who/why probe.

**States, widths and copy:**
- **States:** list states the build has that no frame draws (design to-draw list) and states drawn in frames that are not built (build backlog).
- **Responsive widths:** list widths verified in the build that have no design frames.
- **Copy audit:** collect rendered strings across walked states and check them against agreed product terms, catching typos, inconsistent naming and leftover placeholder or debug text.

## 3. System adherence (design and motion)

**Accepted system artifacts:** CSS custom properties, W3C Design Tokens Format Module (`2025.10`) JSON (value, type and description properties, each written with a leading dollar sign), theme/Tailwind token configs, Figma variables/component libraries, or documented motion specs. Read system files only to compare values; never review code quality.

**Adherence statuses:**

| Status | Meaning |
|---|---|
| **Matched** | Observed value or component aligns with the supplied system. |
| **Off-system** | Observed value or component departs from the system without a documented reason. |
| **System gap** | The design or build needed a token, state or pattern the system does not define. |
| **Not determinable** | Could not be checked from the available sources (state why). |

**Sampled runtime check (build against system):**
Computed CSS (`getComputedStyle`) returns resolved pixel and RGB values rather than token names, so checking every DOM node creates noise. Sample key **app-owned surfaces** across walked screens instead:
- Primary, secondary and destructive buttons (fill, text, border, radius, padding, min height)
- Form inputs and selects (border, focus ring, placeholder, label, error color)
- Typography ramp (headings, body copy, captions, badges/tags)
- Surface backgrounds, dividers and spacing rhythm

**Third-party and vendor UI boundary:**
Separate embedded third-party UI (authentication modals, payment fields, maps, support widgets) from app-owned UI. Label token or styling mismatches inside vendor widgets as **vendor-owned (outside system)** so they do not clutter the build's token backlog. Still score any user-facing UX defect inside those flows under the core UX criteria (and note the vendor owner on the finding).

**Motion adherence:**
- Judge animation duration and easing **only** when a motion system is supplied, comparing `document.getAnimations()` output against the system's duration/easing tokens (note that script-driven animations may be missed).
- When no motion system is supplied, write **"No motion system supplied"** in the Fit block and check only WCAG motion safety (`2.2.2` Pause, Stop, Hide [A]; `2.3.1` Three Flashes [A]; `2.3.3` Animation from Interactions [AAA]) and `prefers-reduced-motion: reduce` behavior.

## 4. Backlogs by owner

End the Fit block with three short action lists grouped by owner (omit empty owners):
- **Design:** update stale frames, draw missing states and responsive widths, resolve unintended omissions.
- **System:** add missing tokens, states or patterns (`system gap`), fix token-level contrast or scale defects.
- **Build:** align off-system surfaces and drift items where the build lags design, wire missing states.

## Sources

| Source | URL | Date |
|---|---|---|
| W3C Design Tokens Community Group, Design Tokens Format Module 2025.10 (Final Report) | https://www.designtokens.org/TR/2025.10/format/ | 2025-10-28 (checked 2026-12-01) |
| W3C, Web Content Accessibility Guidelines (WCAG) 2.2 (2.2.2, 2.3.1, 2.3.3) | https://www.w3.org/TR/WCAG22/ | 2024-12-12 (checked 2026-12-01) |
| MDN Web Docs, `Document.getAnimations()` | https://developer.mozilla.org/docs/Web/API/Document/getAnimations | checked 2026-12-01 |
