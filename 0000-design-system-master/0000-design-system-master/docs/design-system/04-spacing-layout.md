## Spacing & Layout

### Spacing Scale

AGEM uses a base-4 spacing scale. It ships as tokens, so a gap is a name rather
than a number: `--spacing-05` in CSS, `$spacing-05` in SCSS.

| Token | rem | px | Usage |
|-------|-----|----|-------|
| `--spacing-01` | 0.125 | 2 | Hairline only: a divider inset, an icon nudge |
| `--spacing-02` | 0.25 | 4 | Label-to-input gap, tight internal spacing |
| `--spacing-03` | 0.5 | 8 | Checkbox gap, tag gap, small grid gutter, nav sub-item indent |
| `--spacing-04` | 0.75 | 12 | Dropdown padding, mobile gutter |
| `--spacing-05` | 1 | 16 | **Standard unit**: container padding, button horizontal padding, card padding, form block margin, grid gutter |
| `--spacing-06` | 1.5 | 24 | Section heading margin-bottom, modal padding, header horizontal padding, column gutter |
| `--spacing-07` | 2 | 32 | Page content padding, larger section spacing, header nav gap |
| `--spacing-08` | 2.5 | 40 | Top-level page padding, form bottom margin |
| `--spacing-09` | 3 | 48 | Block separation inside a long page |
| `--spacing-10` | 4 | 64 | Home logo margin-bottom, large vertical separators |
| `--spacing-11` | 5 | 80 | Hero padding |
| `--spacing-12` | 6 | 96 | Section break on a marketing page |
| `--spacing-13` | 10 | 160 | Full-bleed section break |

Tailwind's own scale already lands on these values, so `p-4` and
`padding: var(--spacing-05)` are the same 16px. Use the utility in markup and
the token in CSS.

### Page Layout Structure

> **Default page appearance**: The application background is the **AGEM gradient**, the same signature look used across the platform (Studio, Workshops, and the apps). A warm light grey base (`#F3F4F5`, `--color-page-bg`) sits beneath a fixed colorful gradient overlay (`.gradient-bg`): a subtle multi-color brand glow at 12% opacity with 100px blur. The overlay is **always present on application pages**, rendered as a fixed, `aria-hidden` layer behind the content; all content sits above it via `position: relative` / `z-index`. It applies to every page, including login. See Section 26 for the `gradient-bg` CSS class.

The app shell is **viewport-locked**: the outer wrapper is exactly `h-screen` with `overflow: hidden`. Header and footer are non-scrollable (`flex-shrink: 0`). Only the `<main>` content area scrolls (`flex: 1; overflow-y: auto`). This ensures the footer is **always visible** at the bottom of the viewport – it never scrolls away.

```
┌─────────────────────────────────────────────────┐  ← h-screen, overflow-hidden
│ Header (.app-header, h: 64px, shrink-0)         │
├────────────┬────────────────────────────────────┤
│ Sidebar    │ Content Area (flex-1)              │
│ w: 306px   │ padding: 32px                      │
│ bg: #FAFAFA│ overflow-y: auto  ← only this      │
│ collapsible│ region scrolls                     │
│ to 14px    │                                    │
├────────────┴────────────────────────────────────┤
│ Footer (h: 64px, shrink-0, always visible)      │
└─────────────────────────────────────────────────┘
```

**React implementation:**
```tsx
<div className="flex flex-col h-screen overflow-hidden">
  <Header />                                        {/* shrink-0 */}
  <main className="flex-1 overflow-y-auto p-8">     {/* scrollable */}
    <Outlet />
  </main>
  <footer className="h-16 border-t shrink-0">      {/* always visible */}
    …
  </footer>
</div>
```

### Grid System

- **12-column grid** with `16px` gutters
- Container is centered, max-widths scale with breakpoint:
  - `sm`: 540px | `md`: 720px | `lg`: 960px | `xl`: 1140px | `xxl`: 1320px

### Spacing Rules

1. **Consistent internal padding**: Cards, popups, and modals all use `16px` or `24px` internal padding – never mix within a component.
2. **Between-section spacing**: Use `24px` between major sections, `16px` between form fields.
3. **Button groups**: Space buttons with `16px` gap (footer/form) or `24px` gap (section actions).
4. **Never use odd pixel values** (3px, 5px, 7px). Stick to multiples of 4.
