## Color System

### Brand Palette

| Token | Hex | CSS Variable | Usage |
|-------|-----|-------------|-------|
| Dark Blue | `#121A38` | `--dgem-dark-blue` | Primary text, dark backgrounds, filled buttons, sidebar active |
| Blue | `#0058AB` | `--dgem-blue` | Primary actions, links, active states, toggle on, pagination active |
| Turquoise | `#02CDC9` | `--dgem-turquoise` | Accent highlights, hover on dark backgrounds, "updated" tags |
| Light Blue | `#1DB8F2` | `--dgem-light-blue` | Focus rings, input focus borders, secondary accent, chart line 1 |
| White | `#FFFFFF` | `--dgem-white` | Backgrounds, text on dark surfaces |

The Figma palette sheet calls turquoise "AGEM Cyan". The token name here is
older and is referenced across ten apps, so the name stays and the value follows
Figma.

### Extended Palette

The rest of the Figma palette sheet. These are hues, not meanings: use them for
illustration, category coding, and marketing surfaces. A status never comes from
here, it comes from the semantic tokens below.

| Token | Hex | CSS Variable |
|-------|-----|-------------|
| Grape | `#AE3EC9` | `--dgem-grape` |
| Violet | `#6741D9` | `--dgem-violet` |
| Green | `#38B24C` | `--dgem-green` |
| Lime | `#82C91E` | `--dgem-lime` |
| Yellow | `#FFC200` | `--dgem-yellow` |
| Orange | `#FF922A` | `--dgem-orange` |
| Red | `#FF304D` | `--dgem-red` |

### Neutral Scale

The Figma primitive ramp, monotonic from 50 to 900.

| Token | Hex | CSS Variable | Usage |
|-------|-----|-------------|-------|
| Grey-50 | `#FAFAFA` | `--grey-50` | App background, sidebar bg, card bg |
| Grey-100 | `#F5F5F5` | `--grey-100` | Body background, scrollbar track, muted bg, chip default |
| Grey-200 | `#ECECEC` | `--grey-200` | Borders, dividers, progress bar track |
| Grey-300 | `#D4D4D4` | `--grey-300` | Scrollbar thumb, filled input border |
| Grey-400 | `#A3A3A3` | `--grey-400` | Placeholder text, dark-mode muted text |
| Grey-500 | `#737373` | `--grey-500` | Labels, secondary text, chart ticks |
| Grey-600 | `#525252` | `--grey-600` | Muted text on a tint |
| Grey-700 | `#404040` | `--grey-700` | Muted foreground, form labels, table headers |
| Grey-800 | `#262626` | `--grey-800` | Tree lines, high-emphasis neutral fill |
| Grey-900 | `#171717` | `--grey-900` | Toast title on white |

### Semantic Colors

Meaning, not hue. These are the Danger, Warning and Success 500 steps from
Figma. Warning is an orange rather than the palette yellow, because yellow text
never reaches AA.

| Token | Hex | CSS Variable | Usage |
|-------|-----|-------------|-------|
| Red | `#E30021` | `--color-red` | Errors, destructive actions, delete buttons |
| Red Light | `#FF816E` | `--color-red-light` | Light red accent, dark-theme destructive |
| Yellow | `#FF9C29` | `--color-yellow` | Warnings, on-hold status |
| Green | `#178C3D` | `--color-green` | Success, active status, check marks |
| Info | `#0058AB` | `--color-info` | Informational messages |
| Brown | `#AA7243` | `--color-brown` | Bronze badges, calendar tone |

Each of the three carries a tint pair for pills and banners: the 50 step fills,
the 100 step draws the border, the 700 step writes. The 500 steps above are
hues, not label colours: none of them clears 4.5:1 as 12px text on its own 50
fill, so a chip label always takes the 700.

| CSS Variable | Hex | | CSS Variable | Hex |
|---|---|---|---|---|
| `--color-red-50` | `#FFE8EB` | | `--color-green-50` | `#E8F7ED` |
| `--color-red-100` | `#FFD0D6` | | `--color-green-100` | `#CFF0D8` |
| `--color-red-700` | `#C4001C` | | `--color-green-700` | `#12752F` |
| `--color-yellow-50` | `#FFF4E6` | | `--color-blue-50` | `#E6F1F7` |
| `--color-yellow-100` | `#FFE8CC` | | `--color-light-blue-100` | `#D2F1FC` |
| `--color-yellow-700` | `#A85A00` | | `--color-light-blue-300` | `#77D4F7` |

`--color-yellow-600` (`#E58921`) stays in the ramp as a hue step. It reaches
2.44:1 on `--color-yellow-50`, so never write a label with it.

### Semantic text (no fill under it)

A status word printed straight onto a surface takes one of four aliases. These
flip with the theme; the tint steps above do not, so a constant one that reads
on white goes muddy on navy.

| Alias | Light | Dark |
|---|---|---|
| `--color-success-foreground` | `--color-green-700` | `#46C97A` |
| `--color-warning-foreground` | `--color-yellow-700` | `#F0A94E` |
| `--color-danger-foreground` | `--color-red-700` | `--color-red-light` |
| `--color-info-foreground` | `--dgem-blue` | `--dgem-light-blue` |

### Theme Aliases (CSS Custom Properties)

Always use aliases in component code – never hardcode hex values:

```css
/* Correct: uses theme alias */
color: var(--color-foreground);
background: var(--color-primary);

/* Wrong: hardcoded value */
color: #121A38;
background: #0058AB;
```

| Alias | Light Value | Dark Value |
|-------|------------|------------|
| `--color-primary` | `--dgem-blue` | `--dgem-light-blue` |
| `--color-primary-foreground` | `--dgem-white` | `--dgem-dark-blue` |
| `--color-secondary` | `--grey-100` | `#1E2548` |
| `--color-secondary-foreground` | `--dgem-dark-blue` | `--dgem-white` |
| `--color-accent` | `--dgem-turquoise` | `--dgem-turquoise` |
| `--color-accent-foreground` | `--dgem-dark-blue` | `--dgem-dark-blue` |
| `--color-destructive` | `--color-red` | `--color-red-light` |
| `--color-background` | `--dgem-white` | `--dgem-dark-blue` |
| `--color-page-bg` | `#F3F4F5` | `#0E1430` |
| `--color-foreground` | `--dgem-dark-blue` | `#FAFAFA` |
| `--color-border` | `--grey-200` | `#2A3260` |
| `--color-ring` | `--dgem-blue` | `--dgem-light-blue` |
| `--color-card` | `--grey-50` | `#182044` |
| `--color-muted` | `--grey-100` | `#1E2548` |
| `--color-muted-foreground` | `--grey-700` | `--grey-400` |

### Color Rules

1. **Dark Blue (`#121A38`)** is the primary text color on light backgrounds. Never use pure black (`#000`).
2. **Blue (`#0058AB`)** is for interactive elements only – buttons, links, active states. Never use it for passive text.
3. **Turquoise (`#02CDC9`)** is an accent – use sparingly for highlights and hovers on dark backgrounds. Never use as a background for large areas.
4. **Light Blue (`#1DB8F2`)** is for focus rings and secondary accent. It's the first color in chart series.
5. **Red** is reserved for errors and destructive actions. Never use red for decorative purposes.
6. **Yellow** is reserved for warnings and "on hold" status.
7. **Green** is reserved for success and "active" status.
8. **Never reduce text opacity.** Do not use `text-foreground/80`, `text-foreground/70`, or any opacity modifier on text color utilities. Use the semantic color tokens at full opacity instead: `text-foreground` for body text, `text-muted-foreground` for secondary text, specific grey tokens (`text-grey-500`, `text-grey-600`) for tertiary text. Opacity-reduced text creates inconsistent contrast and fails accessibility checks.

### Chart Colors (ordered)

A chart series is a category, not a status. Read in order, starting at 1; never
pick a series because of what its colour means, and never let `--chart-5` stand
in for an error.

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--chart-1` | `#1DB8F2` | same | `--dgem-light-blue` |
| `--chart-2` | `#02CDC9` | same | `--dgem-turquoise` |
| `--chart-3` | `#FFC200` | same | `--dgem-yellow` |
| `--chart-4` | `#71609E` | `#A594D1` | grape |
| `--chart-5` | `#FF816E` | same | `--color-red-light` |
| `--chart-6` | `#00828E` | `#2FB3C0` | deep teal |
| `--chart-7` | `#BE4D00` | `#F08A3C` | burnt orange |
| `--chart-8` | `#0058AB` | `#4E9FE0` | `--dgem-blue` |

Four of the eight go muddy on a navy page, so the dark theme lifts exactly
those. The other four already read in both.

Use the token, never the hex: `fill="var(--chart-3)"` in Recharts, or the
Tailwind alias `bg-chart-3`. A consumer app must not redeclare this palette in
its own `tailwind.config.js`.
