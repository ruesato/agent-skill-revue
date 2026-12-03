---
name: revue-learn
description: >
  Explain the UX laws, heuristics, and standards behind a completed revue report.
  Writes a companion learning-guide.md or answers a question on a single finding.
---

# Revue learning guide

Turn a completed UX review into a practical learning guide grounded in the team's own product. Default to a **mixed product team** audience (Design, Engineering, Product); narrow to a single role or a single finding when asked.

## Inputs and modes

1. **Locate the review.** Use the `.revue/{review}/` folder named in the user's request, or the most recent completed `.revue/{review}/report.md` if only one exists (ask if several exist and none was named). Read `report.md`, `findings.md` (if present), and `context.md` (if present).
2. **Choose output shape:**
   - **Full guide (default, or `for designers` / `for engineers` / `for product managers`):** write `.revue/{review}/learning-guide.md` and tell the user its path.
   - **Single finding or concept (for example, invoking `revue-learn` on `Finding 12`):** reply in chat with one focused concept card, and offer to save it to `learning-guide.md`.
3. **Never modify `state.md` or `report.md`**, and never change scores or severities.

## Structure of `learning-guide.md`

```markdown
# Learning guide: {product name}
{date} · Audience: {Mixed product team / Design / Engineering / Product} · Report: [report.md](report.md)

## 1. {Plain concept name}
- **In this review:** {Finding N (Severity X, level), …}. {1-2 sentences on the exact element and user cost from report.md.}
- **Visual:** {Embed 1 tight screenshot from `evidence/` with descriptive alt text (`![...](evidence/{slug}.png)`), a 2-column comparison table, or a small Mermaid flow/ARIA diagram following `../revue/references/visuals.md`.}
- **The principle:** {2-4 plain sentences in your own words explaining the mechanism and any scope limits.}
- **Evidence tier:** {Standard / Empirical law / Heuristic / Analogy / Rubric judgment}. {One clause on what that means for prioritization.}
- **What to watch for next time:**
  - **Design:** {One concrete habit or check.}
  - **Engineering:** {One concrete habit or check.}
  - **Product:** {One concrete habit or check.}
- **Read more:** [{Open explainer or WCAG 2.2 Understanding title}]({verified URL}) · [{Primary citation, if different}]({verified URL}) *(mark paywalled DOIs as `(paywalled)`)*

(Repeat per concept, grouped to avoid repetition and ordered by worst severity from Severity 1 down to Severity 4.)

## Why good decisions held up
- **{Decision from Section 4}:** {1-2 sentences naming the principle or standard that made it work, with a verified link.}

## Myths we did not use
- **{Myth from source-register.md Do not cite, e.g. 7±2 for menus or the 3-click rule}:** {One sentence on why revue does not score on it.}
```

When the user asks for a single role, replace the three role lines under **What to watch for next time** with 2-3 concrete checks for that role.

## Always

- **Observed harm first.** Laws explain findings; never frame a concept as "violates X's law".
- **Verified URLs only.** Copy URLs verbatim from [source-register.md](../revue/references/source-register.md) or the criteria files in `../revue/references/`. Never guess slugs, invent URLs, or fetch the web. Prefer WCAG 2.2 Understanding pages and free practitioner links first.
- **Reuse rules.** Follow Class A-D rules in [source-register.md](../revue/references/source-register.md): write all explanations in your own words; cite ISO by number, title, edition, and principle names only (zero ISO text); cite Baymard as a link only; treat `lawsofux.com` and `shapeof.ai` as index pointers only.
- **Writing discipline.** Follow [writing.md](../revue/references/writing.md): peer tone (never patronizing), plain words, concrete numbers and actors, no UX buzzwords, no guessed emotions, no mid-sentence em dashes. Run a quick edit pass before saving `learning-guide.md`.
- **Visuals.** Follow [visuals.md](../revue/references/visuals.md): embed real crops from `evidence/` (or focused Mermaid diagrams for flow/ARIA concepts) with descriptive alt text; never fabricate product UI or copy copyrighted diagrams.
