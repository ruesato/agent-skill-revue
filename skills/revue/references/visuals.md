# Explain with visuals

Use real screenshots, tight crops, comparisons, and focused diagrams so designers, engineers, and product managers can see each finding directly instead of reconstructing the screen from text. Applies to `report.md`, `learning-guide.md`, and any companion artifact saved in `.revue/{review}/`.

## 1. Capture and save as you go

Never leave captured visuals stranded in a browser MCP output directory or temporary scratchpad. Save or copy them into `.revue/{review}/evidence/` as you inspect screens in stages 1, 3, and 8:

- **Running web app ([code-intake.md](code-intake.md)):** capture a PNG to the browser tool's allowed output root, then copy it into `.revue/{review}/evidence/` right away. Prefer element-level or viewport screenshots over tall full-page scrolls.
- **Figma ([figma-intake.md](figma-intake.md)):** copy key saved `get_screenshot` frames (or tight crops of them) into `.revue/{review}/evidence/`.
- **User-supplied screenshots:** copy or link referenced frames into `.revue/{review}/evidence/`.
- **Naming and links:** name each file with a lowercase kebab-case slug (`finding-01-account-panel`, `drift-mobile-nav`, `pass-320px-reflow`) plus its format's extension, and embed it as a Markdown image with a relative path into `evidence/`, so `.revue/{review}/` stays portable when moved or shared.

## 2. Visual types that earn their space

| Type | When to use it | How to build it |
|---|---|---|
| **Tight cropped screenshot** | Every top finding (`report.md`) and every UI concept card (`learning-guide.md`). | Capture the specific component or viewport region rather than a 5,000 px full-page scroll. |
| **Callout annotation (optional)** | Tiny or subtle defects (`12x13 px` hit targets, faint borders, focus rings, long line measure) where a plain crop makes the reader hunt. | Add a temporary non-destructive highlight box or label in the browser DOM using document-anchored `position: absolute` (the element's viewport position plus the page's scroll offsets, never `position: fixed`) before capture and remove it immediately after, or crop tightly. Fall back to a tight unannotated crop if no annotation tool is available. |
| **Side-by-side comparison** | Design vs. build drift (`Fit`), before vs. after revisions, desktop vs. mobile (`375 px` / `320 px`), light vs. dark mode. | Use a 2-column Markdown image table (`| Figma frame | Live build |`). Avoid raw HTML so it renders across GitHub, editors, and Notion. |
| **Mermaid diagram (`flowchart` or `sequenceDiagram`)** | Multi-step walkthrough drop-offs, auth handoffs, or invalid vs. valid ARIA trees that a static screenshot cannot show. | Keep diagrams small and specific to the product. Quote labels that contain parentheses, brackets, or colons. |
| **Dimension score visual (optional)** | Section 6 `Dimensions` in `report.md` so stakeholders can scan weak vs. strong dimensions at a glance. | Place a compact visual bar or Mermaid `xychart-beta` beside the table, never in place of it. |

## 3. Where visuals go

- **`report.md` ([report-template.md](report-template.md)):**
  - **Section 3 (Top findings):** 1 tight crop directly under each top finding (top 3-5 findings).
  - **Section 6 (Dimensions):** optional score visual alongside the table.
  - **Section 7 (Fit):** 2-column side-by-side image tables for key design-vs-build drift or responsive pairs.
  - **Section 13 (Revision comparison):** optional before/after side-by-side pair for major resolved visual defects.
  - **Never** embed screenshots inside the 9-column Findings table (Section 5).
- **`learning-guide.md` (`revue-learn` skill):**
  - **Each concept card:** 1 tight screenshot (or side-by-side comparison / Mermaid ARIA or flow diagram) illustrating the reviewed product's example.
  - **Why good decisions held up:** 1 passing-state screenshot when captured (for example, clean `320 px` reflow or empty state).

## 4. Guardrails

- **Verify every image before embedding.** Open each captured or cropped image with your file or image reading tool to check for clipping, shifted callouts, or stray content. Non-100% browser zoom (`devicePixelRatio` such as `1.1x`) can clip element-level `locator.screenshot()` crops on the right and bottom edges; capture the viewport and crop cleanly when that happens (note: the built-in macOS image tool centers a crop whose offset is zero, zero; use one, one for the top left corner).
- **Real evidence only.** Never AI-generate mockups of the reviewed product, and never copy diagrams from copyrighted sources (Class B, C, or D in [source-register.md](source-register.md)). Any conceptual diagram in `learning-guide.md` must be original and tied to a finding from the review.
- **Accessible by default.** Every image needs descriptive alt text naming what is visible and why it matters (never just "screenshot"). Every chart or diagram must accompany plain text so screen readers, terminals, and PDFs lose nothing.
- **Privacy check.** Inspect logged-in captures for personal data, tokens, or account emails before saving to `evidence/`. Keep `.revue/` out of git.
- **Graceful fallback when `evidence/` is empty.** If `revue-learn` runs on an older review with no saved images in `evidence/`, check `context.md` for source image paths to copy, offer to capture fresh screenshots if the app or design is available, or use focused Mermaid diagrams and note where screenshots can be added.
