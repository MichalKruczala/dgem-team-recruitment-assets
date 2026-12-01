# Transactional email

The AGEM notification email. One shell, two palettes, shared by every AGEM
service so a mail from Studio and a mail from the LLM Gateway are the same
object with different words in it.

Source: [`src/email/layout.js`](../../src/email/layout.js).
Built artifacts: `dist/email/` (run `npm run build:email`).

## Why email is different

Email clients do not read CSS custom properties, do not load external
stylesheets, and many of them strip `class` attributes. So the shell does two
things at once:

1. Every value is **inlined on the element**. That is what Outlook, Gmail and
   the rest actually render.
2. Every element also carries a `dgem-*` class, and the head carries a
   `@media (prefers-color-scheme: dark)` block that repoints those classes at
   the dark palette. Clients that support it (Apple Mail, iOS Mail,
   Outlook.com) flip; clients that do not keep the inlined light values.

The token values are resolved once, in the `LIGHT` and `DARK` tables at the top
of `layout.js`. Those tables mirror [`tokens.css`](../../src/css/tokens.css).
When a token changes, change it there too.

## Palette mapping

| Role | Light | Dark | Token |
|---|---|---|---|
| Page | `#F3F4F5` | `#0E1430` | `--color-page-bg` |
| Card | `#FFFFFF` | `#121A38` | `--color-background` |
| Text | `#121A38` | `#FAFAFA` | `--color-foreground` |
| Muted text | `#404040` | `#A3A3A3` | `--color-muted-foreground` |
| Border | `#ECECEC` | `#2A3260` | `--color-border` |
| Button fill | `#121A38` | `#FFFFFF` | `.dgem-btn--filled` (it flips in dark) |
| Button label | `#FFFFFF` | `#121A38` | `--dgem-white` / `--dgem-dark-blue` |
| Link | `#0058AB` | `#1DB8F2` | `--color-primary` |
| Callout rule | `#02CDC9` | `#02CDC9` | `--dgem-turquoise` |

Email has its own type scale, one step larger than the app, because it is read
in a mail client at arm's length: heading 32/40 Bold, body 16/24 Regular, small
14/20 Regular. Ubuntu is pulled in with an `@import` for the clients that honour
it and falls back to `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`.

## Logos

`src/assets/email/logo-agem-email-light.png` (navy lockup) and
`logo-agem-email-dark.png` (white lockup, same light-blue chevron). Both are
144x128 PNGs shown at 72x64, inlined as base64 data URIs so a shell file is
self-contained and no image has to be hosted.

SVG is not usable here: Gmail and Outlook both refuse it. The dark lockup is
the light one with the navy recoloured to white, so the two stay identical in
shape.

In the adaptive shell both images ship and the dark one is hidden until the
media query fires. In the single-palette shells only the matching one ships.

## Artifacts

| File | Use |
|---|---|
| `dist/email/dgem-email.html` | Light inline plus the dark media query. Send this one. |
| `dist/email/dgem-email-light.html` | Light only, no media queries. For a forced-light preview. |
| `dist/email/dgem-email-dark.html` | Dark only. For a forced-dark preview. |
| `dist/email/preview-light.html` | The shell filled with the sample notification. |
| `dist/email/preview-dark.html` | Same, dark. |

Each shell carries `<!-- EMAIL_CONTENT -->` where the body goes. A service
stores only that inner body as an editable template, so editing a template
cannot break the frame.

**The `dgem-*` class on a body element is the whole contract.** The dark palette
is a block of class overrides, so the shell repaints exactly what opted in. A
body written by hand, or one stored from an older version of the helpers, keeps
its light inline colours: the card flips to navy underneath it and the text
stays dark on dark. Compose a body from the helpers below, or put the same
classes on your own markup. The card sets `color` as well as `background-color`,
so an element with no colour of its own inherits the right ink, but an element
that pins one inline wins over that and stays as it was authored.

If a template renders correctly in light and goes unreadable in dark, look at
the stored body first, not at the shell.

## Structure

```
page (--color-page-bg), 32px top and bottom
  card, 600px, 16px radius, --color-background
    48px 40px 40px 40px
      logo          72x64, left aligned, 40px below it
      <!-- EMAIL_CONTENT -->
      footer        14px muted, automated-notice + sign-off
```

Below 640px the card goes full width, loses its radius, and the cell padding
drops to 32/24. The heading steps down to 26/32.

## Content helpers

`layout.js` exports the blocks a service composes a body from. Each takes the
palette so the light and dark files come out of one definition.

| Helper | Renders |
|---|---|
| `heading(text, c)` | 32/40 Bold, left, 24px below |
| `subheading(text, c)` | 18/24 Semibold, 24px above and 12px below. A section title inside a body |
| `p(text, c)` | 16/24 Regular, 16px below |
| `small(text, c)` | 14/20, muted |
| `detailRow(label, value, c, head)` | One row of the details table. `head` makes it bold. |
| `detailsTable(rows, c)` | The bordered wrapper around those rows |
| `button(url, label, c)` | Pill CTA, left aligned, with the VML fallback Outlook needs |
| `callout(text, c)` | Turquoise-ruled note box |
| `spacer(px)` | Vertical gap |

Backends mirror this set in `app/services/email_layout.py` with the same names
in snake_case, so a body reads the same in either language.

## Rules

- Do not add a colour that is not in the two tables above. If email needs a new
  role, add the token to `tokens.css` first, then map it here.
- Keep the button a pill. It is the same `.dgem-btn--filled` contract as the
  app: navy in light, white in dark.
- Never put the logo on a coloured plate. The lockup is transparent and sits on
  the card.
- Red stays for errors. A warning or an informational aside is a `callout`.
- The footer is part of the shell, not the body. A template author edits the
  message, never the frame.
