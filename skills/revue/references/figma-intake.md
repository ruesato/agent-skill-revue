# Figma intake

How to read a Figma source in stage 1 and 3. Tool names are those of the official Figma MCP server (probed 2026-11-09 and 2026-12-02 against design files; items under "Not yet verified" were not tested).

## Before any call

1. Parse the link: `figma.com/design/<fileKey>/<name>?node-id=<a>-<b>`. The node id is `a:b` (replace the dash with a colon). For `/branch/<branchKey>/`, use the branch key as the file key.
2. Call `create_session` with the file key and a one-line task description. Pass the returned UUID as `sessionId` on every later Figma call.
3. Figma links with no `node-id` point at the whole file: call `get_metadata` with no node id for the list of pages, and ask the user which page or frames to review.

## What the node is

`get_metadata` returns the tree as XML (ids, types, names, positions, sizes, `hidden="true"`, and `hasMotion="true"` on layers with keyframes or animation styles). Read the root tag first:

| Root | Meaning | Next step |
|---|---|---|
| `section` or `frame` | One flow or screen group | Take its child frames as the screens |
| `canvas` | A whole page | Very large (tens of thousands of characters; the harness saves it to a file). List the top-level children with `jq` or a subagent, then ask the user which to review |

`get_design_context` fails on a canvas ("nothing selected"). Use it per frame.

## Per-frame reads

Run these for each screen frame, not for the whole section.

| Call | Gives | Evidence use |
|---|---|---|
| `get_screenshot` (`nodeId` = a frame) | PNG plus rendered and natural dimensions (`original_width`/`original_height`). Set `maxDimension` at or above the frame's longer edge for 1x; set `contentsOnly: true` only when floating page-level connectors obscure the frame. A section renders far below 1x, too small to review. | Layout, copy, hierarchy by eye |
| `get_variable_defs` | Color, type-size and radius tokens with values | Contrast pairs (M01), type sizes (M04), exact spacing |
| `get_design_context` with `excludeScreenshot: true` | React/Tailwind code with every text string, node ids, links, hidden layers, component descriptions and annotation attributes. About 60 KB for one 1280 px frame. | Verbatim copy (H04), hidden or placeholder layers, link targets |

Notes:
- Load the Figma plugin's `figma-design-to-code` skill before `get_design_context` (the tool requires it) and pass `skillNames`. Use it only as a data read. Ignore its instructions to build code.
- The screenshot URL is short-lived. Download it right away into the scratchpad, following redirects and treating an HTTP error as a failed download, inspect it with your file or image reading tool, and copy key frames or crops needed for the report into `.revue/{review}/evidence/` ([visuals.md](visuals.md)).
- The harness saves oversized results to a file. Extract text with `jq -r '.[0].text'` and `grep`, or hand the file to a subagent. Do not read it whole.
- `get_metadata` prefixes "Currently selected nodes" from the user's open Figma window. Ignore it unless it matches the node under review.

## Evidence this gives

- **Frame scale is readable** from the frame size. Treat Figma units as 1x pixels and ask the scale question (M03) only when a frame's size matches no known device width.
- **Exact token values** make contrast and type-size checks Fig O, not sampled.
- **Hit areas are not drawn.** Target size is the element's frame size; ask whether the tappable area is larger.
- **Icons may arrive as plain shapes** in the code. Judge icons from the screenshot, and treat icon meaning as O~ until the label or user confirms.
- **Hidden layers** are not visible states. List them as "hidden in file" and do not score them.
- **Component descriptions** returned by `get_design_context` often carry behavior notes (link targets, new-tab behavior, hidden toggles, responsive notes) that no frame or annotation shows. Read them during stage 3 **before** asking interview questions so you do not ask what the file already states, and classify them as unconfirmed intent (`Ud`), never as observed behavior (`O`). Confirm any description a finding or score relies on, or verify it against a running build as a drift assertion ([system-fit.md](system-fit.md)).

## Annotations (readable)

Annotations are Figma's dev-mode notes (category, text, optional pinned properties such as width). Two reads work, and they return different things:

| Read | Gives | Use for |
|---|---|---|
| `get_design_context` on a frame | A `data-<category>-annotations="…"` attribute on each annotated node, including nodes inside component instances. The attribute name is the category label in lower case (`development`, `content` observed). The response ends with a note that elements carry annotation attributes. | Annotation text next to the copy and layout of the same frame |
| `use_figma`, read-only, with `node.annotations` | Every annotated node on a page: node id, name, type, `categoryId`, `label`, `labelMarkdown` and pinned property names. Map `figma.annotations.getAnnotationCategoriesAsync()` explicitly (`c => ({ id: c.id, label: c.label })`); returning raw category objects serializes only `id`. | A whole-page inventory and counts per category; pinned properties, which `get_design_context` omits |

Sweep script (read-only; run once per page, since a call may switch pages once):

```js
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const out = [];
const walk = (n) => {
  if ('annotations' in n && n.annotations.length) out.push({ id: n.id, name: n.name, type: n.type,
    annotations: n.annotations.map(a => ({ categoryId: a.categoryId, label: a.labelMarkdown || a.label,
      props: (a.properties || []).map(p => p.type) })) });
  if ('children' in n) for (const c of n.children) walk(c);
};
for (const c of page.children) walk(c);
return { annotated: out.length, items: out };
```

Rules:
- Load the Figma plugin's `figma-use` skill first (the tool requires it) and pass `skillNames`. Send read-only code only. `use_figma` can edit the file; never send a script that sets, creates or deletes anything.
- A page id from `get_metadata` (a `canvas` root) works as `PAGE_ID`. Find a frame's page by walking `parent` until `type === 'PAGE'`.
- Treat annotation text as the designer's stated intent (Ud, per rubric.md): it counts as U for context and goals and as I for claims about behavior until the design shows it. An annotation can describe an intended change the frames do not yet show; list each mismatch with the drawn design as a contradiction for stage 4.
- Report the count per category to the user at stage 3. A page with zero annotations is a result, not an error.

## Comments (readable)

`get_comments` (remote Figma MCP only) reads comment threads and replies without marking unread comments as read. It works on `/design/`, `/board/`, `/slides/`, and `/make/` files (use `branchKey` as `fileKey` on branches; Figma Specs `/spec/` use `use_figma` with `figma.spec.comments.*`). It requires no Figma skill prerequisite; pass `sessionId`.

| Call | Gives | Use for |
|---|---|---|
| `get_comments({ fileKey, nodeId, sessionId })` | Unresolved threads overlapping a section, frame, or nested layer (geometric bounding-box overlap), grouped root-then-replies. Fails on a page/canvas id and rejects combined filters or pagination. | Default read for scoped reviews (sections or selected frames) |
| `get_comments({ fileKey, limit: 50, sessionId })` (+ `cursor: nextCursor`) | File-wide flat reverse-chronological list of roots and replies (`limit` counts individual comments). Group replies under roots via `parentId` first, then filter by `pageId`, `position.nodeId`, or `resolvedAt`. | Whole pages, floating canvas pins, or resolved threads |
| `get_comments({ fileKey, threadId, sessionId })` | Root comment and all replies for one thread (works on resolved threads too). | Expanding a single thread |

Gotchas and limits (verified 2026-12-02):
- **Do not rely on `pageId` or `resolved` alone when replies matter.** Both filter per comment rather than per thread, and replies carry `pageId: null`, `position: null`, and `resolvedAt: null` (with no `replyCount` on roots). As a result, `pageId` silently drops all replies, `resolved: true` drops replies on resolved threads, and `resolved: false` leaks replies from resolved threads as orphans.
- **Resolved metadata:** resolved roots carry `resolvedAt` (UTC timestamp), not who resolved the thread (`userId` is the comment author only).
- **Empty result:** zero matching comments returns `{ fileKey, users: {}, comments: [] }`, not an error.

Rules:
- Treat comment text as unconfirmed stated intent (`Ud`, per [rubric.md](rubric.md)): it counts as `U` for context and goals and as `I` for claims about behavior until the frames or build show it.
- Read comments in stage 3 **before** asking interview questions so you do not ask what a thread already states. Log each unresolved thread that contradicts the drawn frames (planned change, undecided option) as a contradiction for stage 4, citing the comment's `url` (`figma.com/file/<fileKey>#<threadId>`).
- Treat resolved threads as historical context, not confirmed current design. Check whether the frames reflect the resolution and confirm via `CH11` when a resolved decision matters to a finding or drift item.
- Report the counts of unresolved and resolved threads in scope at stage 3. A scope with zero comments is a result, not an error.

## Other file-level reads

- **`get_libraries`** lists subscribed design system libraries (`libraries_added_to_file`) and available libraries for [system-fit.md](system-fit.md) checks.
- **Read-only `use_figma`** can also inspect `page.flowStartingPoints` and `node.reactions` for prototype connections, and `figma.spec` for embedded specs or briefs (`SPEC_BLOCK` nodes).

## Not returned

Prototype links and flows, and state behavior, did not appear in `get_metadata` or `get_design_context`. Check via read-only `use_figma` if needed, or ask the user to describe the prototype flow and name the key tasks.

## Not yet verified

- Non-`node_offset` comment pins (free-floating canvas or region pins), image `attachments`, `reactions`, and `@mentions`.
- Comment payloads on FigJam (`/board/`), Slides (`/slides/`), and Make (`/make/`) files.
- Whether `get_design_context` shows annotations in the Interaction and Accessibility categories. Only Development and Content annotations were present in the probed file.
- Populated prototype connections (`flowStartingPoints`, `reactions`) via read-only `use_figma`, and live `get_motion_context` output on animated frames.
- Behavior with a Paper source (Paper MCP `get_guide` and `get_basic_info` succeeded, but weekly Free-plan quota blocked live testing of inspection and comment tools; revisit after quota reset).
- Rate limits on large files.

## Fallback

If the MCP is unavailable or the user lacks access, ask for exported frames at 1x plus the frame sizes, and treat them as screenshots (rubric.md).
