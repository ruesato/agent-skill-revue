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
| `get_design_context` with `excludeScreenshot: true` | React/Tailwind code with every text string, node ids, links, hidden layers, and component descriptions. About 60 KB for one 1280 px frame. | Verbatim copy (H04), hidden or placeholder layers, link targets |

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

## Not returned

Comments, annotations, prototype links and flows, and state behavior did not appear in any response. Ask the user to paste comments and annotations, describe the prototype flow, and name the key tasks. Until a probe on a file with known annotations shows otherwise, mark comments and annotations "not readable via MCP" in the inventory.

## Not yet verified

- Whether annotations or dev-mode notes appear in `get_design_context` for an annotated frame.
- Whether prototype connections can be read with another call.
- Behavior with a Paper source (flow.md treats it as Figma when structured data is readable).
- Rate limits on large files.

## Fallback

If the MCP is unavailable or the user lacks access, ask for exported frames at 1x plus the frame sizes, and treat them as screenshots (rubric.md).
