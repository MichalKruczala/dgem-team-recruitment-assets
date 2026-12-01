## Typography

### Font Stack

```css
--font-sans: "Ubuntu", sans-serif;
--font-mono: "Ubuntu Mono", monospace;
```

The fonts ship with this package. Importing the design system (or only its
tokens) loads them; an app needs no `<link>`, no Google Fonts request and no
CSP exception:

```css
@import "@dgem/design-system";          /* everything, fonts included */
@import "@dgem/design-system/tokens";   /* tokens, fonts included */
@import "@dgem/design-system/fonts";    /* the @font-face rules alone */
```

What ships, in `src/assets/fonts/` (woff2):

| Family | Weights | Styles | Subsets |
|---|---|---|---|
| Ubuntu | 300, 400, 500, 700 | normal, italic | latin, latin-ext |
| Ubuntu Mono | 400, 700 | normal, italic | latin, latin-ext |

latin-ext covers every EU language written in the Latin script, Polish
included. Each file carries a `unicode-range`, so the browser downloads only
the weights and subsets a page actually renders. An English page at 400 fetches
one file of about 30 KB.

Vite and webpack resolve the `url()`s, fingerprint the files and emit them with
the app. The standalone bundle (`dist/dgem.css`) finds them in
`dist/assets/fonts/`, which the build copies there.

A Content-Security-Policy needs only `font-src 'self'`.

Licence: Ubuntu Font Licence 1.0, in `src/assets/fonts/LICENSE-UFL-1.0.txt`.
Use, embedding and redistribution are allowed, commercial included, as long as
the licence stays with the files and a modified font is renamed. The files are
unmodified copies of Fontsource 5.3.0. Do not subset or edit them here.

### Type Scale

| Style | Size | Line Height | Weight | Letter Spacing | CSS Class |
|-------|------|-------------|--------|---------------|-----------|
| Display | 28px | 1.2 | 300/400/500 | 0.03em | `.text-display` + `-light/-regular/-medium` |
| H1 | 24px | 1.2 | 300/400/500 | 0.01–0.03em | `.text-h1` + weight modifier |
| H2 | 20px | 1.3 | 300/400/500 | 0.01–0.03em | `.text-h2` + weight modifier |
| H3 | 16px | 1.2 | 300/400/500 | 0.01–0.03em | `.text-h3` + weight modifier |
| H4 | 14px | 1.3 | 300/400/500 | 0.003–0.03em | `.text-h4` + weight modifier |
| Toolbar Title | 18px | 1.3–1.5 | 300/400/500 | 0.01–0.03em | `.text-toolbar-title` + weight |
| Body | 14px | 1.6 | 300/400/500 | 0.01–0.03em | `.text-body` + weight modifier |
| Body 1 | 16px | 1.5 | 300 | 0.0125em | `.text-body1` |
| Body 2 | 14px | 1.5 | 300 | 0.021em | `.text-body2` |
| Small | 12px | 1.4 | 300/400/500 | 0.02–0.03em | `.text-small` + weight modifier |
| Caption | 12px | 1.4 | inherit | inherit | `.text-caption` |

### Typography Rules

1. **Default body text** is 14px (`text-body`), Regular 400.
2. **Page titles** use H1 Medium (24px/500). Section titles use H2 Medium (20px/500).
3. **Intro/hero text** uses 18px Light (300).
4. **Form labels** are 14px Regular, color `--grey-600`.
5. **Table headers** are 12px Medium (500), color `--color-muted-foreground`.
6. **Never go below 12px** (`text-small`).
7. **Inline monospace is `1em`.** Ubuntu Mono's x-height is 0.47em against Ubuntu's
   0.53em, so at the same `font-size` it renders about 11 percent smaller than the
   text around it. The package corrects that once, in `utilities.css`: `.font-mono`,
   `code`, `kbd`, `samp`, `pre` and the two `.dgem-prose` selectors carry
   `font-size-adjust: 0.53`, which pins the x-height to Ubuntu's ratio and lets the
   browser scale the face up at whatever size the element already has. Never add a
   size reduction on top of it: a `code` span or an inline identifier matches the
   text it sits in.
8. **The mono family is on the elements, not only the class.** `code`, `kbd`, `samp`
   and `pre` take `var(--font-mono)` in `typography.css`. Tailwind's preflight sets
   the same thing from the preset, so a Tailwind consumer sees no change; the rule
   is what makes a bare `<code>` render Ubuntu Mono when the package is imported
   without Tailwind. Reach for the `font-mono` class on an element that is not one
   of those four, such as a `<textarea>` holding a template body.
9. **Name the step, do not size it.** Use the classes above, not the raw Tailwind
   steps (`text-xs`, `text-sm`, `text-2xl`) and never an arbitrary value
   (`text-[11px]`). Four of them map exactly, so the swap is free:
   `text-xs` is `.text-caption`, `text-sm` is `.text-body`, `text-xl` is
   `.text-h2`, `text-2xl` is `.text-h1`, `text-3xl` is `.text-display`.
   `.text-caption` and `.text-small` are the same 12px step: caption is the
   unweighted one for dense metadata, table captions and chart labels.
10. **Weight 700 (Bold)** is rare – only for strong emphasis in running text, never for headings.
11. **Weight 300 (Light)** is the signature style – use for hero areas, display text, and intro paragraphs.
