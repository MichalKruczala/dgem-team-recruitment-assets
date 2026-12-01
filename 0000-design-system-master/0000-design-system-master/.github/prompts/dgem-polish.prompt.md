---
agent: agent
description: Final AGEM design-system alignment pass on a surface before shipping — tighten tokens, spacing, states, and dark mode.
---

# /dgem-polish — final alignment pass

The design is basically right; make it ship-ready and unmistakably AGEM. Fix issues
directly, in place, without changing the intended UX.

Load the `dgem-design` skill and its two references.

## Pass
1. **Tokens** — replace any stray hex with `var(--color-*)`; confirm `dgem-` prefixes;
   swap long-form button names for BEM variants (`--filled`, `--ghost`,
   `--destructive`).
2. **Buttons** — pill shape; `dgem-btn-md` for page actions, `dgem-btn-sm` only in rows
   and compact inline controls; ghost for low-emphasis dismiss.
3. **Spacing** — normalize to base-4; consistent `16`/`24px` internal padding; `24px`
   between sections, `16px` between fields.
4. **Typography** — correct scale and weights (500 headings, 400 body, 300 hero);
   `text-wrap: balance` on H1–H3.
5. **States** — hover/focus/active, disabled, loading, empty, and the green 3s save
   feedback where inline saves happen.
6. **Motion** — AGEM transition tokens; reduced-motion fallbacks.
7. **Dark mode** — verify with `class="dark"`.
8. **Slop sweep** — remove side-stripe borders, gradient text, glassmorphism, eyebrow
   kickers, card-in-card, plain-white backgrounds.

Finish with `npm run lint && npm run build` and a one-line summary of what changed.
