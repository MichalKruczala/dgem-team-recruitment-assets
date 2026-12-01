## Dark Theme

> **AGEM is a LIGHT-FIRST design system.** The default look is a warm light-grey page background (`#F3F4F5`) with white content areas. Dark navy colours (`#121A38`) appear only as filled-button backgrounds, card hover states, and sidebar active items – never as the page background in light mode. An LLM generating dark-navy page backgrounds without a `dark` class is generating incorrect AGEM UI.

Activate with `class="dark"` or `data-theme="dark"` on any ancestor element.

Key changes in dark mode:
- Page background (`.dgem-page-bg` / `--color-page-bg`) becomes deep navy `#0E1430`
- Content surfaces (`--color-background`) become `#121A38` (`--dgem-dark-blue`)
- Header background becomes `hsl(227 47% 15%)`
- Sidebar and cards (`--color-card`) become `#182044`
- Text (`--color-foreground`) becomes `#FAFAFA`
- Primary colour becomes `--dgem-light-blue` (turquoise-leaning blue)
- Muted surfaces (`--color-muted` / `--color-secondary`) become `#1E2548`
- Borders (`--color-border`) become `#2A3260`
- Shadows use pure black rgba instead of Dark Blue rgba

All component styles that use `var(--color-*)` aliases adapt automatically – this now includes neutral tags, chips, `draft`/`inactive` status labels, the switcher, pagination, search, select, date picker, table, and header surfaces. **This is why you must use CSS variables, not hardcoded hex values.** Constant brand/status colours (filled buttons, `active`/`error`/`warning` status, toast variants) intentionally keep their colour in dark mode.

### Dark gradient background

`.gradient-bg` has a dark variant built in: the exact structural mirror of the light
overlay. Same two layers, same geometry (fixed, `inset: -200px`, 100px blur), same six
rainbow stops; only the centre veil flips from white to dark navy (`#0E1430`, the dark
page colour) and the band drops from 12% to 10% opacity because saturated hues read
stronger on navy. The same single `.gradient-bg` div serves both themes with no markup
change.

The Figma dark-gradient proposal stays tokenized for reuse (constant, not
theme-adaptive), available to any app that wants the glow treatment:

| Token | Value | Usage |
|---|---|---|
| `--gradient-dark-base` | `#171717` | Main dark background base |
| `--gradient-dark-start` | `#121A38` | Brand dark-blue layer |
| `--gradient-dark-end` | `#262626` | Soft dark surface transition |
| `--gradient-dark-glow-primary` | `rgba(29, 184, 242, 0.16)` | Light Blue glow |
| `--gradient-dark-glow-cyan` | `rgba(2, 205, 201, 0.12)` | Cyan glow |
| `--gradient-dark-glow-grape` | `rgba(174, 62, 201, 0.10)` | Grape glow |

Rules:

- The gradient is a **page-level background treatment only**. Never apply it inside
  cards, tables, modals, inputs, or form fields.
- Never remove the overlay in dark mode; the glow is part of the AGEM look in both themes.
- Do not build dark mode by inverting colours; components adapt through semantic
  `--color-*` tokens with separate light and dark values.

The `.dgem-scrollbar` thumb also switches to dark-border tones (`#2A3260`, hover
`#3D477F`) so scrollbars do not glow on navy surfaces.

### Theme switch (mandatory header control)

Every AGEM app exposes the theme in the header: an icon-only ghost button
(`dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost`) placed directly before the user
avatar. Unlike the global search and the notifications bell, **the switch is not a
placeholder and is never removed**; both themes ship with the token package, so the
feature always exists.

The switch cycles through three preferences and shows the current one as a Lucide icon:

| Preference | Icon | Behaviour |
|---|---|---|
| `light` | `Sun` | Always light |
| `dark` | `Moon` | Always dark |
| `system` | `Monitor` | Follows `prefers-color-scheme`, live-updates on OS change |

`system` is the default when nothing is stored.

Persistence contract:

1. Store the preference per user (`light`/`dark`/`system`). Use the backend user
   settings endpoint when the app has one, and browser storage (`localStorage`, key
   `dgem-theme`) as the offline fallback. Session-only apps may use `sessionStorage`
   with the same key.
2. Resolve and apply the theme to `<html>` **before first paint** (an inline script in
   `index.html` that also evaluates `prefers-color-scheme` for `system`) so a dark-mode
   user never sees a light flash.
3. Toggle the `dark` class on `document.documentElement`, never on an inner wrapper, so
   fixed overlays like `.gradient-bg` switch together with the app.

### The login page is always light

The login screen renders in light mode for everyone, regardless of the stored preference
or the OS theme. It is the brand-critical first screen and carries the standard (navy)
logo assets. The stored preference is untouched; the user's theme applies again right
after login. Implementation: the boot script skips `/login`, and the page forces light
while mounted (see `useForcedLightTheme` in the UI skeleton).

The reference implementation lives in the UI skeleton: `src/contexts/ThemeContext.tsx`,
`src/hooks/useTheme.ts`, and the boot script in `index.html`.

### Dark component overrides shipped by the package

Some components need more than adaptive tokens; the package ships explicit `.dark`
overrides for them:

- **Buttons**: `--filled` flips to a white pill with navy text; `--outlined`/`--ghost`
  use the foreground token; blue text/outline variants move to light blue.
- **Cards**: `.dgem-card` border becomes `var(--color-border)` (the light-mode black 6%
  hairline is invisible on navy).
- **Select**: the chevron swaps to a light stroke.
- **Switch**: the OFF track recedes to `#2A3260` so it does not outshine content.
- **Progress**: the bar track and pending/disabled steps recede to muted surfaces; the
  bar fill moves to light blue.
- **Date picker**: outside and disabled days use `--grey-600` so de-emphasis still works.
- **Modal**: the overlay scrim deepens to `rgba(0, 0, 0, 0.6)`.
- **Logos**: swap to the `-white` assets (see `23-logos.md`).
