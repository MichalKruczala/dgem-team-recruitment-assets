## Cards

### Standard Card

```html
<div class="dgem-card">
  <div class="dgem-card-body">
    <!-- content -->
  </div>
</div>

<!-- Clickable card that flips to dark on hover -->
<div class="dgem-card dgem-card--interactive">
  <div class="dgem-card-body">...</div>
</div>

<!-- Elevated card – opt-in resting shadow -->
<div class="dgem-card dgem-card--shadow">
  <div class="dgem-card-body">...</div>
</div>
```

| Property | Value |
|----------|-------|
| Background | `var(--color-card)` (`#FAFAFA` light, `#182044` dark) |
| Border | `1px solid rgba(0,0,0,0.06)` |
| Border radius | **16px** (`1rem`) |
| Shadow | **None by default** – cards are flat. Opt in with `.dgem-card--shadow`. |
| Hover (`--interactive`) | Background `var(--dgem-dark-blue)`, text `var(--dgem-white)` + soft shadow (inverts to a light surface with dark text in dark mode) |
| Body padding | `16px` |

### Modifiers

| Class | Effect |
|-------|--------|
| `.dgem-card--shadow` | Adds the multi-layer elevation shadow (`var(--shadow-card)`). Use only when a card needs resting elevation – cards are flat by default. |
| `.dgem-card--interactive` | Clickable card: pointer cursor and a hover state that flips to a dark-blue background with white text (inverts in dark mode) plus a soft hover shadow. |

### Home Page Module Cards

| Property | Value |
|----------|-------|
| Border radius | `16px` |
| Background | `var(--color-card)` (`#FAFAFA` light) |
| Shadow | Opt in with `.dgem-card--shadow` (`var(--shadow-card)`) |
| Min height | `190px` |
| Logo height | `36px` |
| Title | 20px, weight 300 |
| Hover | Use `.dgem-card--interactive`: dark blue background, white text, title weight 500 |

### Card Rules

1. Cards are **flat by default** (no shadow). Add `.dgem-card--shadow` only when a card needs resting elevation; use `.dgem-card--interactive` for clickable cards (hover background flip + soft shadow).
2. Clickable cards should change `cursor: pointer` and have `role="link"` or wrap in `<a>`.
3. Card content uses the standard padding (16px body).
4. Tags inside cards sit at the top, with `8px` spacing between tags.

## Accordion

One disclosure: a header that opens to reveal its contents. Stack them for a
list. Classes: `dgem-accordion` on the wrapper, `dgem-accordion-trigger` on the
header button, `dgem-accordion-caret` on the chevron, `dgem-accordion-body` on
the contents. Add `dgem-accordion--open` to the wrapper to turn the caret.

```html
<div class="dgem-accordion dgem-accordion--open">
  <button type="button" class="dgem-accordion-trigger" aria-expanded="true" aria-controls="sec-1">
    How spend is calculated
    <span class="dgem-accordion-caret"><ChevronDown size={16} /></span>
  </button>
  <div class="dgem-accordion-body" id="sec-1">…</div>
</div>
```

| Property | Value |
|----------|-------|
| Trigger padding | `12px 16px` |
| Trigger type | 14px Medium, `var(--color-foreground)` |
| Hover | `background: var(--color-muted)` |
| Focus | `outline: 2px solid var(--color-ring)`, inset |
| Divider | `1px solid var(--color-border)` on the wrapper bottom |
| Body | `0 16px 16px`, 14px on `var(--color-muted-foreground)` |

The caret sits last and turns when open, so the state is readable without
opening it. Keep the trigger a real summary of what is inside, never just
"More". Render the body only when open, or hide it from the accessibility tree:
a collapsed panel that is still focusable traps a keyboard user.

## Sticky Note

`.dgem-sticky` is the workshop canvas primitive: a square of coloured paper with
dark ink on it.

```html
<div class="dgem-sticky dgem-sticky--yellow">
  <div class="dgem-sticky-handle">…</div>
  <textarea class="dgem-sticky-text">…</textarea>
  <span class="dgem-sticky-meta">Anna Nowak</span>
  <button class="dgem-sticky-resize"></button>
</div>
```

Six papers: `--yellow`, `--pink`, `--blue`, `--green`, `--purple`, `--orange`,
from the constant `--sticky-*` tokens, with `--sticky-ink` for the writing.

Rules:

- **Paper does not flip with the theme.** A sticky note is a physical object: a
  light square with dark ink, in a lit room and a dark one. That is why the
  palette is constant and the ink is a token of its own. Text on paper uses
  `--sticky-ink`, never `--color-foreground`.
- The colour is a domain palette, not brand colour. It groups notes; it does not
  signal status.
- `.dgem-sticky-handle` and `.dgem-sticky-resize` stay invisible until the note
  is hovered or focused, so a wall of notes reads as content, not as controls.
- Placement, dragging, and resizing belong to the board that hosts the note.
