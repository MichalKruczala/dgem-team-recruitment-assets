## Links

### Link Styles

```html
<!-- Standard link on light background -->
<a class="dgem-link dgem-link-light dgem-link-body1" href="#">Link text</a>

<!-- Link on dark background -->
<a class="dgem-link dgem-link-dark dgem-link-body2" href="#">Link text</a>

<!-- Link with icon -->
<a class="dgem-link dgem-link-light dgem-link-icon dgem-link-body1" href="#">
  <i class="icon-arrow-r"></i> Link text
</a>
```

### Link Sizes

| Class | Font Size |
|-------|-----------|
| `dgem-link-h5` | 24px |
| `dgem-link-body1` | 16px |
| `dgem-link-body2` | 14px |
| `dgem-link-body3` | 12px |

### Link Animation

AGEM links use a **background-gradient underline animation** – not `text-decoration` or `border-bottom`.

| Variant | CSS class | Default state | Hover animation | Keyframes |
|---------|-----------|---------------|-----------------|----------|
| **Link** (inline/body) | `dgem-link` | No underline (`background-size: 0 1px`) | Line slides out right, reappears from left, stays | `text-underline` 600ms |
| **Nav link** | `dgem-nav-link` | No underline; `--active` is underlined (`100% 1px`) | Line slides out right, reappears from left, stays | `text-underline` 600ms |
| **Prose link** | `.dgem-prose a` | No underline (`background-size: 0 1px`) | Line slides out right, reappears from left, stays | `text-underline` 600ms |
| **Breadcrumb** | `dgem-breadcrumb-link` | No underline (`background-size: 0 1px`) | Line slides out right, reappears from left, stays | `text-underline` 600ms |

Every link uses the same sweep. A link in body text, a link in a sidebar tree, a
crumb in the footer and a link in the header behave identically, so a reader
learns the motion once. `text-underline2` is kept for backwards compatibility but
nothing in the package uses it: it ends hidden, which leaves a hovered link with
nothing under it.

**How it works:**
- A `linear-gradient` in `currentColor` is applied as a `background` at the bottom of the element (`no-repeat 0 100%`). Using `currentColor` rather than a token keeps the line on the link's own colour, including when the colour changes on hover.
- `background-size` controls visibility: `0 1px` = hidden, `100% 1px` = visible.
- On hover, a keyframe animation manipulates `background-size` and `background-position` to create a sweep effect.
- `padding-bottom: 2px` provides space for the underline to breathe.

**`text-underline2` keyframes** (legacy, ends hidden):
```
0%   → background-size: 0 1px,     position: 0 100%     (hidden, left)
50%  → background-size: 100% 1px,  position: 0 100%     (fully visible, sweeps in from left)
51%  → background-size: 100% 1px,  position: 100% 100%  (anchor flips to right)
100% → background-size: 0 1px,     position: 100% 100%  (sweeps out to right, hidden again)
```

**`text-underline` keyframes** (every link: `dgem-link`, `dgem-nav-link`, `.dgem-prose a`, `dgem-breadcrumb-link`):
```
0%   → background-size: 100% 1px,  position: 100% 100%  (visible, right-anchored)
50%  → background-size: 0 1px,     position: 100% 100%  (sweeps out to right)
51%  → background-size: 0 1px,     position: 0 100%     (anchor flips to left)
100% → background-size: 100% 1px,  position: 0 100%     (sweeps back in from left)
```

### Link Color Behavior

- **Light bg** (`dgem-link-light`): adaptive `var(--color-foreground)` → `var(--color-primary)` on hover. In light mode this is Dark Blue `#121A38` to Blue `#0058AB`; in dark mode the same class renders a light link with a light-blue hover, so it works on the dark surfaces without a class change.
- **Dark bg** (`dgem-link-dark`): `--dgem-white` to `--dgem-turquoise` on hover
- Font weight does **not** change on hover.
- Color transition uses `--transition-base` (200ms).

### Link Rules

1. Links that navigate use `<a>`. Links that trigger actions use `<button class="dgem-btn-text-*">`.
2. External links should include an icon (Lucide `ExternalLink` or `ArrowRight`).
3. Never use blue text that isn't a link – users will try to click it.
4. **Do not use `text-decoration: underline`** – always rely on the background-gradient animation.
5. **Do not add `font-weight` changes on hover** – the animation alone provides sufficient feedback.
6. For navigation links that should always show the underline, use `dgem-nav-link` instead of `dgem-link`.
