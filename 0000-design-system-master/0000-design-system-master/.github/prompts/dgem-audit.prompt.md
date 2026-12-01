---
agent: agent
description: Run AGEM technical quality checks on a UI surface — accessibility, responsive behavior, design-token compliance, and dark mode.
---

# /dgem-audit — technical quality checks

Audit the target surface (or the current file) against AGEM's technical bar. Report
findings grouped by severity (P0 blocker → P2 nice-to-have) with the exact fix. Do not
restyle for taste here — that is `/dgem-critique` and `/dgem-polish`.

Load the `dgem-design` skill and
[`reference/anti-slop.md`](../skills/dgem-design/reference/anti-slop.md).

## Check
1. **Tokens** — no hardcoded hex; all colors via `var(--color-*)` / Tailwind aliases;
   all custom classes `dgem-` prefixed.
2. **Accessibility** — body contrast ≥ 4.5:1 (≥ 3:1 large/bold), placeholders included;
   focus states visible; semantic HTML and ARIA on custom controls; labels tied to
   inputs; touch targets ≥ 40px; heading levels not skipped.
3. **Icons & type** — Lucide React only; Ubuntu only; nothing below 12px; no weight 700
   on headings.
4. **Spacing** — base-4 only (flag 3/5/7/13px); consistent `16`/`24px` internal padding.
5. **Responsive** — no text overflow at any breakpoint; grids reflow; sidebar collapse
   works; no fixed widths that break the shell.
6. **Motion** — ease-out tokens only (no bounce/elastic); `@media (prefers-reduced-motion)`
   fallback present; no layout-property animation on complex subtrees.
7. **Dark mode** — apply `class="dark"` and confirm every surface, border, and text
   token adapts.

## Output
A checklist per category: pass / fail with file + line and the corrective change.
Fix the P0/P1 issues directly when asked; otherwise list them ready to apply.
