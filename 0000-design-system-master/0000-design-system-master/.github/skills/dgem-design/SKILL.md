---
name: dgem-design
description: "Use when designing, redesigning, shaping, critiquing, auditing, polishing, distilling, hardening, adapting, or otherwise improving an AGEM frontend interface. Covers app shells, dashboards, tables, forms, cards, modals, navigation, onboarding, and empty states for the AGEM platform and its apps. Handles UX review, visual hierarchy, information architecture, cognitive load, accessibility, responsive behavior, theming, anti-patterns, typography, spacing, layout, color, motion, micro-interactions, and UX copy. It applies AGEM's design tokens and brand rules as the source of truth. Not for backend-only or non-UI tasks."
argument-hint: "[audit|critique|polish|typeset|layout|distill|harden|clarify|adapt|craft] [target]"
---

# AGEM Design skill

Design and iterate production-grade AGEM interfaces: real working code, committed
design choices, exceptional craft — all on the AGEM design system.

This skill adapts the craft discipline of a general design-quality reviewer to the
**AGEM design system**. Where general design advice and AGEM's brand rules conflict,
**AGEM always wins** — the token package is the source of truth, not a generic
"make it look designed" heuristic.

## Setup (do this before any design work)

1. **Read the canonical guide.** [`AGENTS.md`](../../../AGENTS.md) is the source of
   truth. The visual spec lives in [`docs/design-system/`](../../../docs/design-system/);
   start from its [`README.md`](../../../docs/design-system/README.md) and load only
   the topic files you need.
2. **Identify the surface and its register.** Decide which AGEM archetype
   you are working in and load
   [`reference/product-surfaces.md`](reference/product-surfaces.md). It maps the four
   product archetypes (operational dashboard, authoring and management tool,
   collaborative session workspace, content and search surface) to concrete layout,
   density, and the components each one leans on.
3. **Read the existing code.** Open at least one representative component, page, or the
   token/theme files before writing. Reuse what is there; do not reinvent tokens or
   re-implement `dgem-*` components.
4. **Never generate a palette or pick fonts.** AGEM's tokens and Ubuntu are fixed. A
   general design flow would tell you to seed an OKLCH brand color or pair fonts on a
   contrast axis — **do not**. Use `var(--color-*)` aliases and the Ubuntu type scale.

## Non-negotiable AGEM rules (these override every generic heuristic)

1. **Never hardcode hex colors.** Use `var(--color-*)` aliases or Tailwind utilities
   (`bg-primary`, `text-foreground`). Adaptive `--color-*` aliases for neutral
   surfaces/text/borders; constant `--dgem-*` / `--color-red|-yellow|-green` for brand
   and status.
2. **All custom classes use the `dgem-` prefix.**
3. **All buttons are pill-shaped** (`border-radius: 9999px`). Icon-only buttons use
   `dgem-btn--icon` (circles). This is intentional in AGEM even though generic advice
   caps button radius — the pill is the brand.
4. **Icons are Lucide React** (`lucide-react`). Never icon fonts, Heroicons, Font
   Awesome, or Material Icons.
5. **Font is Ubuntu** (300/400/500/700). Body default 14px Regular. Never below 12px.
   Weight 300 is the signature (hero/display/intro); weight 700 is rare and never on
   headings.
6. **Spacing is base-4** (4, 8, 12, 16, 24, 32, 40, 64). Never odd pixel values.
7. **Page background is the AGEM gradient** (`.gradient-bg`) over the warm grey base
   `#F3F4F5`, on every page including login — never plain white. This is the one
   "warm-neutral background" a generic reviewer would flag as a tell; in AGEM it is the
   brand and must stay.
8. **Never reduce text opacity.** Use semantic tokens at full opacity
   (`text-foreground`, `text-muted-foreground`).
9. **Red = errors only. Blue = interactive only. Turquoise = accent only.**
10. **Dark mode via `class="dark"`** on an ancestor — every change must survive it.

Full matrix: [`docs/design-system/26-do-dont.md`](../../../docs/design-system/26-do-dont.md).

## Craft guidance (kept from general design practice — compatible with AGEM)

These raise quality and do **not** conflict with AGEM. Apply them on every surface.

### Color & contrast
- **Verify contrast.** Body text ≥ 4.5:1 against its background; large text (≥ 18px or
  bold ≥ 14px) ≥ 3:1; placeholders the same 4.5:1. The most common AGEM failure is
  muted-grey body text on the tinted near-white page — if it is even close, move the
  text toward `--color-foreground`. Never chase "elegance" with light grey body text.
- Gray text on a colored fill reads washed out — use a darker shade of the fill's own
  hue or a transparency of the text color, not a flat grey. In AGEM, prefer the
  semantic token pairs already defined for that surface.

### Typography
- Cap body line length at 65–75ch for readability.
- Use `text-wrap: balance` on H1–H3 and `text-wrap: pretty` on long prose.
- Respect the AGEM type scale (`.text-*` classes). Do not invent ad-hoc sizes, and do
  not stack two headings of near-identical size — establish real hierarchy via the
  scale and weight.

### Layout & rhythm
- Vary spacing to create rhythm; do not apply one uniform gap everywhere.
- **Cards are not the default answer.** AGEM ships a card component, so use it when a
  card is genuinely the right affordance — but do not wrap every region in a card, and
  **never nest a card inside a card**. Prefer structure, spacing, and section headings.
- Flexbox for 1D, Grid for 2D. For breakpoint-free responsive grids, use
  `repeat(auto-fit, minmax(280px, 1fr))`.
- Use the AGEM semantic z-index scale (see `docs/design-system/21-z-index.md`). Never
  arbitrary `999` / `9999`.

### Motion
- Motion is part of the build, not an afterthought — but it is quiet in AGEM. Use the
  transition tokens (`--transition-fast|base|slow`, `cubic-bezier(0.4, 0, 0.2, 1)`).
- **No bounce, no elastic easing.** Ease out. This matches AGEM's tokens exactly.
- Animate `transform` / `opacity`, not layout properties, on elements with complex
  children.
- **Reduced motion is not optional.** Every animation needs a
  `@media (prefers-reduced-motion: reduce)` fallback (crossfade or instant).

### Interaction
- Dropdowns inside `overflow: hidden|auto` containers get clipped — use the native
  `<dialog>` / popover API, `position: fixed`, or a portal to escape the stacking
  context.
- Prefer accessible headless primitives for selects, dialogs, and popovers over custom
  `<div>` machinery.

## Absolute bans (anti-slop — reshaped for AGEM)

Match-and-refuse. If you are about to write one of these, restructure instead. Full
list with AGEM-specific tells: [`reference/anti-slop.md`](reference/anti-slop.md).

- **Side-stripe borders** (`border-left|right` > 1px as a colored accent on cards,
  list items, callouts, alerts). Use a full border, a background tint, a leading
  icon/number, or nothing.
- **Gradient text** (`background-clip: text` over a gradient). Use one solid token
  color; emphasize with weight or size. The AGEM *page* gradient is fine; gradient
  *text* is not.
- **Glassmorphism as decoration.** Rare and purposeful, or nothing.
- **Hero-metric / identical-card templates** and **an eyebrow (tiny tracked uppercase
  kicker) or `01 / 02 / 03` marker above every section.** These are AI grammar. Numbers
  earn their place only in a real sequence.
- **Text that overflows its container** at any breakpoint. Test heading copy at every
  width; the viewport is part of the design.
- **Over-rounded surfaces.** Buttons/tags are full-pill by design; cards, inputs, and
  panels use the AGEM radius tokens (do not push cards to 24–40px "for softness").
- **Reintroducing brand color as decoration** — no red for non-errors, no large
  turquoise fills, no blue on non-interactive text.

## The AI-slop test

If someone could look at the screen and say "an AI made that" without hesitation, it
failed. Two altitudes:

- **First-order:** could someone guess the theme from the category alone? For AGEM that
  reflex is already answered by the brand — do not fight it, but do not lean on generic
  SaaS scaffolding (eyebrow kickers, hero-metric rows, endless equal cards) to fill
  space.
- **Second-order:** does the layout read as "generic dashboard template with AGEM
  colors dropped in"? Ground the structure in the real surface archetype
  (`reference/product-surfaces.md`) and real data, not template filler.

## Commands

Each command has a reusable prompt in [`.github/prompts/`](../../prompts/). Invoke with
its slash command or run the workflow inline.

| Command | Slash | Purpose |
|---|---|---|
| craft | `/dgem-craft` | Shape then build a surface from scratch, grounded in an AGEM app archetype |
| audit | `/dgem-audit` | Technical checks: a11y, responsive, tokens, dark mode |
| critique | `/dgem-critique` | UX/visual review: hierarchy, clarity, cognitive load |
| polish | `/dgem-polish` | Final AGEM-alignment pass before shipping |
| typeset | `/dgem-typeset` | Fix Ubuntu hierarchy, weights, sizing |
| layout | `/dgem-layout` | Fix spacing, base-4 rhythm, app-shell structure |
| distill | `/dgem-distill` | Strip complexity to essence |
| harden | `/dgem-harden` | Errors, empty/loading states, i18n, overflow, edge cases |
| clarify | `/dgem-clarify` | Improve UX copy, labels, error messages |
| adapt | `/dgem-adapt` | Responsive behavior across breakpoints |

## Verify (after any change)

```bash
npm run lint     # stylelint
npm run build    # PostCSS bundle → dist/dgem.css
```

Then apply `class="dark"` to an ancestor and confirm the change still holds.
