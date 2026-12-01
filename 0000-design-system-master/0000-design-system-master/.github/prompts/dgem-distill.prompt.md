---
agent: agent
description: Strip an AGEM surface to its essence — remove decorative complexity and redundant structure without losing function.
---

# /dgem-distill — strip to essence

Remove complexity from the target surface until only what earns its place remains. The
result must do the same job with less. Do not remove function, states, or accessibility.

Load the `dgem-design` skill and
[`reference/anti-slop.md`](../skills/dgem-design/reference/anti-slop.md).

## Remove
1. **Decorative scaffolding** — eyebrow kickers, `01 / 02 / 03` markers, hero-metric
   rows, side-stripe borders, gradient text, glassmorphism.
2. **Redundant containers** — cards wrapping single elements, card-in-card, nested
   panels that add no grouping value. Replace with spacing and headings.
3. **Duplicate emphasis** — competing headings, color used where weight/size would do,
   more than one accent fighting for attention.
4. **Excess motion** — animation that adds no information; keep only motion tied to state
   change (with reduced-motion fallback).

## Keep
- Every functional state (empty, loading, error, success).
- Accessibility, focus states, and semantic structure.
- The AGEM shell, tokens, and brand rules.

Report what was removed and why, then verify the surface still works and passes dark
mode.
