---
agent: agent
description: Adapt an AGEM surface for different screen sizes — responsive behavior across the AGEM breakpoints without breaking the shell.
---

# /dgem-adapt — responsive pass

Make the target surface work across screen sizes using the AGEM breakpoints and shell.
Do not redesign; adapt the existing design responsively.

Load the `dgem-design` skill and `docs/design-system/05-breakpoints.md` +
`docs/design-system/04-spacing-layout.md`.

## Adapt
1. **Breakpoints** — use the AGEM scale (sm 540 / md 720 / lg 960 / xl 1140 / xxl 1320);
   container max-widths follow it. Mobile-first: layer `min-width` up.
2. **Shell** — header stays `64px`; sidebar collapses (`306px → 14px`) or moves to an
   off-canvas panel on small screens; `<main>` remains the only scroll region; footer
   stays visible.
3. **Grids** — reflow with `repeat(auto-fit, minmax(280px, 1fr))` or `flex-wrap` instead
   of hard breakpoint jumps where possible.
4. **Tables** (Gateway) — horizontal scroll, stacked rows, or priority columns on narrow
   widths; never let cells overflow.
5. **Typography** — clamp scales so headings never overflow; re-check body line length
   (65–75ch) at each width.
6. **Touch** — targets ≥ 40px; adequate spacing between interactive elements on touch.
7. **Gutters** — `12px` mobile, `16px+` larger; stay on base-4.

Test at each breakpoint (no overflow, no clipped dropdowns) and verify dark mode.
