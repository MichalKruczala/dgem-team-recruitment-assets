## Accessibility

1. **Color contrast**: All text meets WCAG AA (4.5:1 for normal text, 3:1 for large text). Dark Blue `#121A38` on White is 16.3:1. A status word on a tint takes the 700 step, never the 500: see [colors](02-colors.md).
2. **Non-text contrast** (WCAG 1.4.11): anything that shows where a control is, or which state it is in, clears 3:1 against its surface. `--color-border` is a decorative hairline at roughly 1.2:1 and is for separating surfaces; a control outline takes `--color-border-strong`, which clears 3:1 on the page, card, and background surfaces in both themes. Turquoise (`--color-accent`) reaches 1.99:1 on white, so it stays an accent and never carries a boundary or a state in light mode.
3. **Focus indicators**: All interactive elements must show a visible focus ring (`2px solid var(--color-ring)`, `offset: 2px`).
4. **Touch targets**: Minimum `48×48px` for mobile interactive elements.
5. **Semantic HTML**: Use `<button>` for actions, `<a>` for navigation, `<input>` for form fields. Never use `<div>` with click handlers without `role` and keyboard support.
6. **ARIA labels**: Icon-only buttons must have `aria-label`. Modals must have `aria-modal="true"` and `role="dialog"`.
7. **Disabled state**: Use `aria-disabled="true"` alongside visual opacity.
8. **Error messages**: Associate with inputs via `aria-describedby`.
9. **Never rely on color alone** to convey meaning: always pair with text or icons.
