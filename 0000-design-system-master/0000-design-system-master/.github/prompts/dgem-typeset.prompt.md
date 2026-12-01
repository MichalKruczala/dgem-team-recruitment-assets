---
agent: agent
description: Fix typography on an AGEM surface — Ubuntu hierarchy, weights, sizes, and line length.
---

# /dgem-typeset — typography pass

Fix font hierarchy, weight, and sizing on the target surface using the AGEM Ubuntu type
scale. Never introduce a second typeface or ad-hoc sizes.

Load the `dgem-design` skill and `docs/design-system/03-typography.md`.

## Fix
1. **Scale** — map every text element to a `.text-*` class (Display 28 / H1 24 / H2 20 /
   H3 16 / H4 14 / Body 14 / Small 12). No custom `font-size`.
2. **Weights** — 500 for headings, 400 for body, **300 for hero/display/intro only**,
   700 rare and never on headings.
3. **Hierarchy** — ensure each level is visually distinct; eliminate two near-identical
   headings; establish a clear H1 → body path.
4. **Readability** — body line length 65–75ch; `text-wrap: balance` on H1–H3,
   `text-wrap: pretty` on long prose; never below 12px.
5. **Color** — text via semantic tokens at full opacity; form labels 14px Regular
   `--grey-600`; table headers 12px Medium `--color-muted-foreground`.

Report each change as element → old → new, then verify dark mode.
