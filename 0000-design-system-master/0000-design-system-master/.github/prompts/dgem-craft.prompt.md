---
agent: agent
description: Shape then build an AGEM UI surface from scratch, grounded in an AGEM product archetype (operational dashboard, authoring and management tool, collaborative session workspace, or content and search surface) and the AGEM design system.
---

# /dgem-craft — build an AGEM surface from scratch

Shape the UX first, then build production-grade AGEM UI. Never jump straight to markup.

Load the `dgem-design` skill and its
[`reference/product-surfaces.md`](../skills/dgem-design/reference/product-surfaces.md)
before you start. AGEM's tokens and brand rules are the source of truth — never
generate a palette or add a font.

## 1. Frame the surface
- Identify which archetype this belongs to: an **operational dashboard** (data-dense
  governance), an **authoring and management tool** (hierarchical), a **collaborative
  session workspace**, or a **content and search surface**. If ambiguous, ask once.
- State the primary task the user is there to accomplish and the single most important
  thing on the screen. Everything else is secondary.

## 2. Shape (no code yet)
- Choose the shell: header nav always; add the `306px` sidebar only for hierarchical or
  content-heavy navigation.
- Sketch the information hierarchy and the components you will use (tables, forms, cards,
  status/tags, modals). Reuse `dgem-*` components; do not invent.
- Design the empty, loading, and error states up front — they are part of the surface.

## 3. Build
- Use the viewport-locked shell (`h-screen`/`overflow-hidden`, scrolling `<main>` with
  `p-8`, always-visible `64px` footer) over `.gradient-bg` + `#F3F4F5`.
- Apply the archetype's density and color discipline. Pill buttons, Lucide icons, Ubuntu
  type scale, base-4 spacing, `var(--color-*)` only.
- Keep color restrained: red = errors only, turquoise = small accent, blue = interactive
  only.

## 4. Verify
- Run the AI-slop test (no eyebrow-on-every-section, no hero-metric filler, no
  card-in-card, no plain white bg).
- Check contrast (≥ 4.5:1 body), responsive behavior, and dark mode (`class="dark"`).
- `npm run lint && npm run build`.

Deliver complete, working code — not a prototype.
