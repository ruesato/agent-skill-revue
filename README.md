# revue

A Claude Code plugin that reviews the UX of a design, challenges its goals and decisions, and scores it.

**Status: v0.2.0 draft. Not yet tested or released.**

`revue` reads a design (Figma or screenshots) and any product docs, interviews you about what files leave out, questions the goals and decisions behind it, evaluates the design against heuristics, UX laws, and measurable guidelines, and reports findings by severity with an uncalibrated score. An AI-native module applies when the product has AI behavior.

The interview asks one or two questions at a time, in themed groups. The total number of questions can change as the review goes on.

## Progress band

The plugin includes a [Claude Code mod](https://code.claude.com/docs/en/plugins/mods/overview) that draws a progress band above the prompt while a review is running. It shows the stage out of ten, whether a question is waiting for you, how many questions are answered, to go and parked, and the current group. Where the band is not drawn, `revue` numbers the questions in chat instead ("Question 5 of 12").

- A finished review dims the band, turns the bar a muted green and adds a checkmark: a filled circle in the desktop app, ✔ elsewhere. It stays until you run `/clear`, hide it or start another review.
- `/revue-progress` hides or shows the band, and the choice is remembered.
- The band reads only the `state.md` file that `revue` saves. A review run without saving has no band.
- Mods need Claude Code 2.1.287 or later in the terminal, or 2.1.286 or later in the desktop app. Older versions have not been tested with this plugin.

`revue` saves each review in a `.revue/` folder in your working directory, so you can resume an interrupted one by asking for it in a new session. The folder holds your answers and details from your design, and a `.gitignore` inside it keeps it out of git. Depending on your permission settings, Claude Code may ask you to approve the file edits.

After the opening questions, `revue` does its first read of the design in a separate subagent that isn't given the problems you expect, so they don't steer that read. A review starts the subagent without asking you first, and it counts toward your usage.

The skill lives in `skills/revue/`. The first read is in `skills/first-read/`, and the mod in `hooks/`. Run the mod's tests with `claude plugin test .`.
