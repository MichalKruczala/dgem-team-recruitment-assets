---
agent: agent
description: UX and visual design review of an AGEM surface — hierarchy, clarity, cognitive load, and adherence to the app archetype.
---

# /dgem-critique — UX / visual design review

Review the target surface as a senior product designer. Judge whether it does its job
clearly and looks intentional on the AGEM system. This is opinion + reasoning, not a
lint pass (use `/dgem-audit` for the mechanical checks).

Load the `dgem-design` skill and
[`reference/product-surfaces.md`](../skills/dgem-design/reference/product-surfaces.md)
to anchor the critique in the right archetype.

## Evaluate
1. **Primary task** — is the most important action/number obvious within 2 seconds? If
   not, hierarchy is wrong.
2. **Visual hierarchy** — does the type scale + spacing establish clear levels, or is
   everything the same weight? Are there two near-identical headings competing?
3. **Cognitive load** — is anything wrapped in a card that shouldn't be? Card-in-card?
   Endless equal cards? Eyebrow/`01 02 03` scaffolding? Hero-metric filler?
4. **Color discipline** — red only for errors, turquoise only as accent, blue only for
   interactive; no decorative brand color; contrast holds.
6. **Archetype fit** — density and components match the surface (dashboard = dense
   tables; authoring tool = forms/tree; session workspace = session states; content
   surface = reading/line-length).
6. **The AI-slop test** — could someone say "an AI made this"? Name the tell.

## Output
- A short verdict (1–2 sentences): does it work?
- The top 3–5 issues, each with *why it matters* and a concrete AGEM-native fix.
- One thing worth keeping.
