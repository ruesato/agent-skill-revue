# Figma intake

How to read a Figma source in stage 1 and 3. Tool names are those of the official Figma MCP server (probed 2026-11-09 against one design file; items under "Not yet verified" were not tested).

## Before any call

1. Parse the link: `figma.com/design/<fileKey>/<name>?node-id=<a>-<b>`. The node id is `a:b` (replace the dash with a colon). For `/branch/<branchKey>/`, use the branch key as the file key.
2. Call `create_session` with the file key and a one-line task description. Pass the returned UUID as `sessionId` on every later Figma call.
3. Figma links with no `node-id` point at the whole file: call `get_metadata` with no node id for the list of pages, and ask the user which page or frames to review.

## What the node is

`get_metadata` returns the tree as XML (ids, types, names, positions, sizes, `hidden="true"`). Read the root tag first:

| Root | Meaning | Next step |
|---|---|---|
| `section` or `frame` | One flow or screen group | Take its child frames as the screens |
| `canvas` | A whole page | Very large (tens of thousands of characters; the harness saves it to a file). List the top-level children with `jq` or a subagent, then ask the user which to review |

`get_design_context` fails on a canvas ("nothing selected"). Use it per frame.

## Per-frame reads

Run these for each screen frame, not for the whole section.

| Call | Gives | Evidence use |
|---|---|---|
| `get_screenshot` (`nodeId` = a frame) | PNG. Set `maxDimension` at or above the frame's longer edge for 1x. A section renders far below 1x, too small to review. | Layout, copy, hierarchy by eye |
| `get_variable_defs` | Color, type-size and radius tokens with values | Contrast pairs (M01), type sizes (M04), exact spacing |
| `get_design_context` with `excludeScreenshot: true` | React/Tailwind code with every text string, node ids, links, hidden layers, component descriptions and annotation attributes. About 60 KB for one 1280 px frame. | Verbatim copy (H04), hidden or placeholder layers, link targets |

Notes:
- Load the Figma plugin's `figma-design-to-code` skill before `get_design_context` (the tool requires it) and pass `skillNames`. Use it only as a data read. Ignore its instructions to build code.
- The screenshot URL is short-lived. Download it with `curl -f -L -o <path> <url>` into the scratchpad, then view it with Read.
- The harness saves oversized results to a file. Extract text with `jq -r '.[0].text'` and `grep`, or hand the file to a subagent. Do not read it whole.
- `get_metadata` prefixes "Currently selected nodes" from the user's open Figma window. Ignore it unless it matches the node under review.

## Evidence this gives

- **Frame scale is readable** from the frame size. Treat Figma units as 1x pixels and ask the scale question (M03) only when a frame's size matches no known device width.
- **Exact token values** make contrast and type-size checks Fig O, not sampled.
- **Hit areas are not drawn.** Target size is the element's frame size; ask whether the tappable area is larger.
- **Icons may arrive as plain shapes** in the code. Judge icons from the screenshot, and treat icon meaning as O~ until the label or user confirms.
- **Hidden layers** are not visible states. List them as "hidden in file" and do not score them.

## Annotations (readable)

Annotations are Figma's dev-mode notes (category, text, optional pinned properties such as width). Two reads work, and they return different things:

| Read | Gives | Use for |
|---|---|---|
| `get_design_context` on a frame | A `data-<category>-annotations="…"` attribute on each annotated node, including nodes inside component instances. The attribute name is the category label in lower case (`development`, `content` observed). The response ends with a note that elements carry annotation attributes. | Annotation text next to the copy and layout of the same frame |
| `use_figma`, read-only, with `node.annotations` | Every annotated node on a page: node id, name, type, `categoryId`, `label`, `labelMarkdown` and pinned property names. `figma.annotations.getAnnotationCategoriesAsync()` maps category ids to labels. | A whole-page inventory and counts per category; pinned properties, which `get_design_context` omits |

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

## Comments (not readable through the MCP)

Figma comments (threads pinned to the canvas) are not exposed by the Figma MCP tools or by the Plugin API used by `use_figma`. Figma's REST API has a comments endpoint (`GET /v1/files/<fileKey>/comments`). An unauthenticated request returns HTTP 401 "Missing credentials", and this environment holds no Figma token, so the endpoint was not read end to end.

At stage 3, ask the user for the comments in one of these forms:
1. Pasted text, with the thread's node or frame name if they know it.
2. A personal access token with comment-read scope, set as an environment variable they control, so the review can call the REST endpoint. Confirm the scope name against Figma's current scope list; the search probe did not settle it. Never ask the user to paste a token into the chat.

Without either, write "Figma comments: not provided" in the inventory, and treat comment-dependent criteria (open questions, decisions made in review) as U.

## Not returned

Prototype links and flows, and state behavior, did not appear in any response. Ask the user to describe the prototype flow and name the key tasks.

## Not yet verified

- Whether the REST comments endpoint works with a user token (no token available; see above).
- Whether `get_design_context` shows annotations in the Interaction and Accessibility categories. Only Development and Content annotations were present in the probed file.
- Whether prototype connections can be read with another call.
- Behavior with a Paper source (flow.md treats it as Figma when structured data is readable).
- Rate limits on large files.

## Fallback

If the MCP is unavailable or the user lacks access, ask for exported frames at 1x plus the frame sizes, and treat them as screenshots (rubric.md).
