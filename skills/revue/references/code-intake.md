# Built-app intake (web)

How to inspect a running web application in stages 1, 3 and 8 of [flow.md](flow.md). **Scope (v1): rendered web apps in a browser only.** Native mobile simulators and emulators are out of scope for now.

**UX only, never code quality.** Do not evaluate architecture, linting, type checks, tests or code style. You may read run instructions (such as `README` or `package.json`), recorded fixtures or mocks, and design- or motion-system token files only to run the app and locate the system. Never score code.

## 1. Stage 1 setup and safety

Confirm all of the following with the user before starting a server or opening a browser:

1. **Relationship mode** — how this build relates to any design files:
   - **Implements design:** the build is an implementation of the design under review. Rendered build behavior governs UX scoring where observed design and build disagree; mismatches go to the Fit block ([system-fit.md](system-fit.md)).
   - **Current baseline:** the build is the existing product and the design is a proposed new version. Score the design, and still log differences against the build in the Fit block so unintended feature omissions or regressions are caught.
   - **Build only:** no design files. Score UX criteria from the build and run system fit if a system is supplied.
2. **Environment and consent:** local dev server or dedicated test instance only. Ask before starting any process, running a command or opening a browser. Check `README.md` and `package.json` for alternate HTTPS or auth-enabled dev scripts before assuming the default `dev` command; if a package-manager version shim fails, fall back to the local binary (for example `./node_modules/.bin/vite`).
3. **Backend and telemetry check:** ask whether localhost talks to a live or staging backend, real analytics, transactional email or external webhooks. Agree which actions are read-only and which writes (if any) are allowed.
4. **Hard safety rules:**
   - Local or test instances only; never point at production.
   - Never take destructive or outward actions (deleting shared data, sending emails, purchasing, posting externally) or follow external third-party OAuth redirects automatically.
   - Never read, type, store or log passwords, API keys, tokens or session files.
   - Never fetch external scripts or checkers from a CDN at runtime.
   - Offer to sign out, close the browser and stop any server you started at the end.
5. **Project harness:** ask whether the repo includes mock fixtures, forced-error presets or test scripts you can use to reach non-happy states cleanly.
6. **Pin the run metadata** in `context.md` so results stay reproducible: commit hash (or version), viewport widths tested, data mode (fixtures/mocks vs. live API), auth state (signed out, signed in, or both), and browser engine (if the product targets more than one engine, note single-engine testing as a stated limit).

## 2. Credentials ladder

Start at **Rung 0**. Move up only with explicit user approval. At every rung: use a test account on a local or test instance; the user completes sign-up, CAPTCHA and verification codes; never read, type or log secrets; keep screenshots local and private inside `.revue/{review}/evidence/`.

| Rung | How it works | Exposure and rules |
|---|---|---|
| **0 (default)** | You open the login URL in the browser; the user signs in by hand during Stage 1 setup. You never see the password. | Lowest. **Never touch, snapshot or evaluate the browser after handing off Rung 0 sign-in until the user confirms they are back on the app.** |
| **1 (opt-in)** | Reuse a browser profile or saved storage state for a **throwaway local test account only**. | A session file is a live credential: store strictly outside every repository, never open, read or log it, and offer to delete it when the review ends. |
| **2 (later)** | Attach to a tab in the user's browser through a browser-bridge extension. | Higher: inherits that browser profile's sessions. Require a dedicated test profile; untested. |
| **3 (later)** | Use a host-provided credential tool with per-item user approval (the agent never sees the values; the user handles verification codes). | Depends on the host; invoke only if the host provides one. |

## 3. Interaction with the blind first read

The blind first read (`revue:first-read` in Claude Code, or an isolated subagent reading `../../first-read/SKILL.md` in Codex or Antigravity) asks no questions, writes no files and never opens `.revue/`.

- Complete Stage 1 server startup, consent and any Rung 0 sign-in **before** starting the blind first read.
- Pass the blind first read the live URL (plus any design sources, brief and `context.md`), instructing it to take read-only baseline observations only (no interactive prompts, no file writes, no destructive clicks). When the isolated subagent cannot share the browser MCP session, capture one read-only baseline accessibility snapshot and full-page screenshot in Stage 1 and pass those files instead.
- Run the budgeted interactive walk, forced states, multi-width checks and evidence screenshots in the **main session** during Stages 3 and 8.

## 4. Browser capabilities and fallback

Use whatever browser tool the environment provides that supports these capabilities. Playwright MCP tool names are listed as a reference mapping (flags noted from docs search; verify available flags before invoking):

| Capability | Use in review | Playwright MCP reference |
|---|---|---|
| Navigate and wait | Load routes, handle back/forward/refresh and deep links | `browser_navigate`, `browser_navigate_back`, `browser_wait_for` |
| Resize viewport | Desktop, tablet and 320 / 375 px mobile reflow checks | `browser_resize` |
| Emulate media | Reduced motion, dark/light color scheme, forced colors, print | `browser_emulate_media` |
| Screenshot | Visual comparison against frames; save to `.revue/{review}/evidence/` | `browser_take_screenshot` |
| Accessibility tree | Names, roles, states, landmark and heading structure (`H12`) | `browser_snapshot` |
| Read-only JS evaluation | Computed styles, bounding boxes, tab order, overflow, animations | `browser_evaluate` |
| Keyboard and pointer | Clicks, typing, Tab/Shift+Tab, Enter, Space, Escape | `browser_click`, `browser_type`, `browser_press_key` |
| Console and network | Uncaught errors, failed loads, local analytics event names | `browser_console_messages`, `browser_network_requests` |

Playwright MCP profile options (verify against the installed version before use): persistent profile via `--user-data-dir` (Rung 1, outside any repo); clean session via `--isolated`, optionally seeded with `--storage-state`; existing-browser attach via `--extension` (Rung 2).

Browser-tool guardrails:
- **Screenshot paths:** MCP browser servers may restrict file writes to their own output directory rather than `.revue/{review}/evidence/`. Capture element or viewport crops to the tool's allowed root and copy them into `.revue/{review}/evidence/` immediately ([visuals.md](visuals.md)).
- **Idle tab resets:** after long pauses between turns, verify `location.href` before running `browser_evaluate` (an idle browser tab may reset to `about:blank`).
- **Real CSS width:** read `window.innerWidth` and `window.devicePixelRatio` before claiming exact CSS widths; browser zoom shifts `innerWidth` relative to the requested window size.

**Fallback without a browser tool:** ask the user for exported 1x screenshots of key screens and states with viewport widths, treat them as Screenshots ([rubric.md](rubric.md)), and record which live checks could not be run.

## 5. Walk budget

Automated DOM and reflow checks are cheap per screen; driving forced states across every flow is what eats turns and context. Budget walks by separating automated screen checks from interactive flow depth, matching the context card's cap of up to 3 top tasks:

- **Every unique reviewed screen (automated pass, Section 6):**
  - Computed contrast, target sizes and gaps, typography and line length, ARIA structure and nested-interactive check.
  - `320 px` reflow, 200% text zoom and WCAG 1.4.12 text-spacing overrides.
  - Emulated settings: `prefers-reduced-motion: reduce`, dark/light scheme (if supported), `forced-colors: active`.
- **Top tasks on the context card — up to 3 (full interactive matrix):**
  - Widths: desktop (matching design frame width, e.g. 1440 px) and mobile (`375 px`).
  - Keyboard and focus walk (Section 6).
  - Forced states (prefer project fixtures/mocks): empty/zero-result, loading/slow, offline/failed request, very long text, many items, invalid input/URL, interruption (back/forward/refresh mid-task).
  - Account matrix (when auth exists): signed out, signed in, failed sign-in, expired session, and whether work entered signed out carries over after sign-up.
  - If a large app has more than 3 critical flows, ask the user at intake which 3 get the full forced-state walk and record the rest in walk coverage.
- **Secondary flows (smoke pass):**
  - Default desktop width and mobile width, happy path, plus any specific risk or contradiction already on the register.

Record every planned state as **reached** or **not reached** (with why) so the report's walk coverage is explicit. Save per-finding screenshots in `.revue/{review}/evidence/` (local and private; never commit).

## 6. Zero-dependency core checks

Run these using only built-in browser capabilities and read-only page JavaScript — no external packages and no CDN fetches. A local accessibility checker (such as a local `axe-core` install outside the app repo) is optional and requires user consent.

| Check | How to observe | Feeds |
|---|---|---|
| **Contrast (text and non-text)** | Read computed `color`, `backgroundColor` and border/icon colors on rendered elements; sample screenshots for text over imagery or gradients. Compute WCAG 2 contrast ratio. | `M01`, `M02` |
| **Target size and spacing** | Read `getBoundingClientRect()` width, height and edge-to-edge gap to neighboring interactive targets at 1x CSS pixels. | `M03` |
| **Typography and line length** | Read computed `fontSize`, `lineHeight`, text alignment and rendered characters per line on body and secondary copy. | `M04` |
| **Keyboard, focus visible, Focus Not Obscured and ARIA structure** | Tab through the view recording `document.activeElement` order vs. visual geometry; compare `:focus-visible` style against resting style (WCAG 2.4.7); check whether sticky headers, footers or banners intersect `activeElement.getBoundingClientRect()` (WCAG 2.4.11); test modal focus traps and Escape; inspect accessibility-tree names, roles, landmarks (`<main>`), required ARIA parents (`tablist` for `tab`), and **nested interactive controls** (`a`, `button`, `[role="button"]`, `[role="link"]` containing focusable descendants, WCAG 4.1.2). | `H12`, `M02` |
| **Reflow and text spacing** | Resize to `320 px` and test 200% text size (WCAG 1.4.4, 1.4.10); temporarily apply WCAG 1.4.12 overrides (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, paragraph spacing `2em`) and check for `document.documentElement.scrollWidth > window.innerWidth` or clipped text (`scrollHeight > clientHeight` on hidden-overflow boxes). Revert overrides after checking. | `M05` |
| **Animations and motion safety** | Call `document.getAnimations()` during state transitions to inventory active CSS animations, transitions and Web Animations with durations (note: `requestAnimationFrame`-driven motion may be missed). Re-run with `prefers-reduced-motion: reduce`. Check WCAG 2.2.2 (A, pause/stop/hide auto-moving content > 5 s), 2.3.1 (A, no > 3 flashes/s) and 2.3.3 (AAA, disable interaction motion). | `H12`, Fit block |
| **Lab timing and layout shift** | Observe action response times against Nielsen's 0.1 / 1 / 10 s limits and label all timings **"lab"** (`M06` stays unscored without field data). Observable visual layout shift or jank that causes mis-clicks or disorientation scores as a UX defect under `H03` or `H07`. | `H03`, `H07`, `M06` (lab note only) |
| **Console errors and failed loads** | Inspect console errors, uncaught rejections and failed image/font/API requests triggered by user flows. Treat user-visible breakage (silent failure, broken icon, stalled spinner) as UX evidence, not code-quality review. | `H03`, `H08` |
| **Measurement check (optional)** | Only if local analytics safety permits: observe local event/request names (never payloads or personal data) to check whether the user's stated success measures can be computed. | Challenge register |

**Accessibility limit:** keyboard walks and accessibility-tree inspection verify structural semantics and focus, which lifts `H12` from 2 to at most **3** when clean. They do not verify real screen-reader announcement or assistive-technology usability; score **4** on `H12` still requires real assistive-technology testing.

## Sources

| Source | URL | Date |
|---|---|---|
| W3C, Web Content Accessibility Guidelines (WCAG) 2.2 (1.4.4, 1.4.10, 1.4.12, 2.2.2, 2.3.1, 2.3.3, 2.4.7, 2.4.11) | https://www.w3.org/TR/WCAG22/ | 2024-12-12 (checked 2026-12-01) |
| MDN Web Docs, `Document.getAnimations()` | https://developer.mozilla.org/docs/Web/API/Document/getAnimations | checked 2026-12-01 |
| Microsoft Playwright MCP (persistent profile, isolated mode, storage state, browser extension; verified via docs search, re-check flags on use) | https://github.com/microsoft/playwright-mcp | checked 2026-12-01 |
| Jakob Nielsen, Response Times: The 3 Important Limits, NN/g | https://www.nngroup.com/articles/response-times-3-important-limits/ | 1993, updated 2014 |
