---
agent: agent
description: Fix layout, spacing, base-4 rhythm, and app-shell structure on an AGEM surface.
---

# /dgem-layout — layout & spacing pass

Fix spacing, rhythm, and structure on the target surface. Work on the AGEM shell and the
base-4 scale; do not introduce novel page structures.

Load the `dgem-design` skill and `docs/design-system/04-spacing-layout.md` +
`docs/design-system/16-navigation.md`.

## Fix
1. **Shell** — viewport-locked (`h-screen`/`overflow-hidden`); scrolling `<main>` with
   `p-8`; header `64px` and footer `64px` both `flex-shrink: 0`; sidebar `306px` only
   when navigation is hierarchical or content-heavy.
2. **Spacing** — snap all values to base-4 (4/8/12/16/24/32/40/64); flag odd pixels;
   `24px` between sections, `16px` between fields; consistent `16`/`24px` internal
   padding (never mixed within one component).
3. **Rhythm** — vary spacing to create hierarchy instead of one uniform gap everywhere.
4. **Grids** — Flexbox for 1D, Grid for 2D; `repeat(auto-fit, minmax(280px, 1fr))` for
   breakpoint-free responsive grids; don't default to Grid where `flex-wrap` is simpler.
5. **Cards** — remove needless card wrappers and any card-in-card; use structure and
   headings instead.
6. **z-index** — semantic scale only, never `999`/`9999`.

Report the structural changes, then verify responsive behavior and dark mode.
