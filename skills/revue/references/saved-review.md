# Saved review

Write the review to disk as you go, so an interrupted one can resume. Used in every stage of [flow.md](flow.md).

## Files

One folder per review: `.revue/{review}/` in the working directory, `{review}` a short name for the design. When you create `.revue/`, also write a git ignore file inside `.revue/` whose only line is `*`, because these files hold client material and the user's words. Tell the user the path once.

| File | Holds | Write it |
|---|---|---|
| `state.md` | The stage and one line per question | Whenever either changes |
| `context.md` | Sources as read (links, screen names or node IDs, date), AI module on or off, context card without its review focus | Stages 1-2 |
| `answers.md` | The user's words under each question ID; review focus, expected problems and views on the design | When you receive them |
| `register.md` | Flow list, inventory, evidence classes, challenge register | Stage 3 on |
| `findings.md` | Criterion results, findings and Fit items | As each pass in stages 6-9 ends |
| `report.md` | The report | Stage 10 |
| `learning-guide.md` | Companion UX learning guide created on demand by the `revue-learn` skill (never modifies `state.md` or `report.md`) | On demand after stage 10 |
| `evidence/` | Local screenshots and tight crops from Figma, user images, or live browser walks, embedded via relative paths ([visuals.md](visuals.md); never committed) | Stages 1, 3, and 8 (main session only) |

Give the blind first read the sources and the text of `context.md`. Never give it this folder, `evidence/` or `answers.md`.

## state.md

```markdown
# Revue: Room booking
Stage: 4

## Goals and success
- [x] CH7 What is your first guess at why it failed?
- [>] C2 How will you know it worked?
- [ ] C6 Which goal wins when speed and detail pull apart?
- [~] C9 Who can see other people's bookings?
- [-] C-H03 Dropped: answered under C2
```

| Marker | Meaning |
|---|---|
| `[ ]` | Queued |
| `[>]` | Asked, waiting for the reply |
| `[x]` | Closed: answered, "I don't know", or still unanswered after its one re-ask |
| `[~]` | "Answer later", not yet re-asked |
| `[-]` | Dropped without an answer, with the reason |

- Keep this format exact. The progress band reads this file, and an unknown marker or stage stops it counting.
- `Stage:` is the number 1-10 of the current stage, then `done` once the report is written.
- One line per question, under its group heading. Start with its ID from the register or the question bank. A probe gets no line; a new follow-up gets a new ID (`C2.2`).
- Add a question's line as soon as you queue it, including the stage 2 intake.

## Saving

Save before you send your next message, in this order: `answers.md`, then `register.md` or `findings.md`, then `state.md` with the next questions marked `[>]`. A save cut short then repeats a question instead of losing one.

If you cannot write files, or the user says not to, run the review without saving and say once that it cannot be resumed.

## Resuming

Before intake, look for a `.revue/*/state.md` whose stage is not `done`. If one covers these sources, or the user asks to resume, say its stage and how many questions are closed and left. When the user did not ask to resume, ask whether to resume it or start over in a new folder.

To resume:
1. Read the folder's files, the current stage's section in [flow.md](flow.md), and [interview-bank.md](interview-bank.md) section A.
2. List the sources again and compare them with `context.md`. Say what differs, then ask only whether the design changed since that date. This check gets no line in `state.md`. Inventory anything that changed before going on.
3. Keep a first read that `register.md` already holds; run it only if it is missing.
4. Close a `[>]` question that `answers.md` already answers; otherwise ask it again. Never re-ask `[x]` or `[-]`.

Where `state.md` is unreadable or disagrees with `answers.md`, trust `answers.md`, rebuild `state.md` and tell the user.

## Reassessing a completed review (when a build arrives)

Never reopen or overwrite a folder whose `state.md` is `done` — doing so destroys the baseline needed for Revision comparison and breaks the progress band's finished-review tracking.

When a completed design-only review exists under `.revue/` and the user returns with a running build (or a revised design):
1. Create a **new** folder (for example `.revue/{review}-build/`) with a fresh `state.md` starting at `Stage: 1` (keeping the exact format above).
2. Read the prior folder's `context.md` and `report.md`. Pre-fill the new `context.md` with confirmed product/user/goal facts for quick confirmation in stage 2, and record the prior folder path as the revision baseline.
3. Import the prior report's "Check when built" list (unresolved `X`/capped items, build-deferred questions and key design assertions) into stage 3's walk checklist so they are verified first.
4. Compare findings in stage 10's Revision comparison section (`resolved`, `new`, `unchanged`), never scores.
