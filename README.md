# revue

A Claude Code plugin that reviews the UX of a design, challenges its goals and decisions, and scores it.

**Status: v0.1.0 draft. Not yet tested or released.**

`revue` reads a design (Figma or screenshots) and any product docs, interviews you about what files leave out, questions the goals and decisions behind it, evaluates the design against heuristics, UX laws, and measurable guidelines, and reports findings by severity with an uncalibrated score. An AI-native module applies when the product has AI behavior.

The interview asks one or two questions at a time, in themed groups, and numbers them ("Question 5 of 12") so you can see where you are. The total can change as the review goes on.

`revue` saves each review in a `.revue/` folder in your working directory, so you can resume an interrupted one by asking for it in a new session. The folder holds your answers and details from your design, and a `.gitignore` inside it keeps it out of git. Depending on your permission settings, Claude Code may ask you to approve the file edits.

After the opening questions, `revue` does its first read of the design in a separate subagent that isn't given the problems you expect, so they don't steer that read. A review starts the subagent without asking you first, and it counts toward your usage.

The skill lives in `skills/revue/`. The first read is in `skills/first-read/`.
