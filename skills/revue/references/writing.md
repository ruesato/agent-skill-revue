# Writing discipline

Keep conversation turns and reports direct, concrete, and free of generic AI phrasing. Apply these rules during every stage, and run a final edit pass on `report.md` before saving in stage 10.

## In conversation (stages 1-9)

- **No praise or agreement openers.** Skip "Great point", "That makes sense", or "Thanks for sharing". Respond directly as a peer.
- **No chatbot closers.** Skip "Let me know if you need anything else" or "I hope this helps". End with the next question, decision, or stage handoff.
- **No process narration.** Do not announce what you are about to inspect unless asking permission or confirming scope. State what you found.
- **Put uncertainty in the basis, not in hedged prose.** State observed facts plainly and mark guesses in the basis label or "To verify". Never stack hedges ("might potentially seem to").
- **One name per thing.** Use the same term for each screen, control, and flow across turns and the final report.

## In the report (stage 10)

### Word choice and substance
- **Cut UX buzzwords and AI filler.** Avoid: *intuitive, seamless, delightful, frictionless, clean and modern, visual clutter, cognitive overload, elevates, streamlines, empowers, suboptimal, best practices, additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant, utilize, leverage, paradigm, flywheel, north star, harness, substrate, wedge, vector, nexus, ratchet*. Keep concrete UI and token terms such as *surface* or *primitive* only when naming a design-system token.
- **Name the person, the element, and the cost.** Replace generic "users" with the named group from the context card (for example, a first-time visitor or a keyboard user). Describe observable cost (extra steps, missed path, wrong input), not guessed emotions ("frustrates users", "creates anxiety"). Give the mechanism or number.
- **Concrete recommendations only.** Replace vague advice ("improve visual hierarchy", "refine microcopy", "follow accessibility best practices") with one specific change to a named screen or control.
- **Cut generic sentences.** Delete any sentence that could appear unchanged in another product's review, including empty praise openings and wrap-up platitudes.
- **Plain words and spelled-out terms.** Follow the plain-words rule in [report-template.md](report-template.md). Expand web or domain abbreviations (`CTA`, `a11y`, `bg`) on first use unless quoting exact interface copy.

### Structure and punctuation
- **Cut filler constructions.** No trailing "-ing" phrases that add no fact ("...ensuring clarity", "...highlighting the gap"). No "not just X, but Y". Say "is" or "has", not "serves as", "stands as", "boasts", or "features". Say "to", not "in order to". Delete "it is important to note that".
- **Active voice.** Name who or what acts unless the actor is unknown or irrelevant.
- **One idea per sentence in prose.** Split long sentences in Top findings, Challenges, and Why this rating. Keep table cells tight and scannable.
- **No mid-sentence em dashes as asides.** Use a period or a comma. Trailing citation parentheses such as `(Finding 1, Severity 2, major)` and numeric ranges such as `0-4` stay.
- **Do not pad lists to three.** List only the findings, strengths, or pushbacks that earned a spot.
- **No redundant bold labels.** Structured lead-ins (`Fix:`, `You said:`, `**Reviewed:**`) stay, but never follow a bold label by repeating the same words.
- **Clean formatting.** Use sentence-case headings, straight quotes, and no decorative emojis.

## Stage 10 edit pass

Before writing the final `report.md`, scan Top findings, Challenges, and the Findings recommendations against this checklist. Rewrite any line that relies on a banned word, guessed emotion, trailing "-ing" padding, mid-sentence em dash, or vague recommendation.
