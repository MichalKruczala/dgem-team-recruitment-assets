# Anti-slop — AGEM edition

Deterministic "an AI made this" tells, reshaped for the AGEM design system. Each entry
is **match-and-refuse**: if you are about to write it, restructure instead. The column
on the right is what AGEM wants in its place.

## Cross-surface bans (always wrong in AGEM)

| Tell | Do this instead |
|---|---|
| **Side-stripe border** — `border-left`/`border-right` > 1px as a colored accent on cards, list items, alerts, callouts | Full border, background tint, leading icon/number, or nothing |
| **Gradient text** — `background-clip: text` over a gradient | One solid `--color-*` token; emphasize with weight/size. (The AGEM *page* gradient is fine; text gradients are not) |
| **Decorative glassmorphism** — blur/glass cards used for style | Solid AGEM surfaces; blur only when it materially helps and stays crisp |
| **Hero-metric template** — big number + small label + supporting stats + gradient accent | Real hierarchy from the type scale; lead with the number that matters, in context |
| **Identical card grids** — endless equal cards of icon + heading + text | Vary structure; use cards only where a card is the right affordance; never nest cards |
| **Eyebrow on every section** — tiny uppercase tracked kicker above each heading | One deliberate kicker as a system, or none. Not AI grammar on every block |
| **Numbered section markers** (`01 / 02 / 03`) as default scaffolding | Numbers only when the section truly is an ordered sequence |
| **Text overflow** — long heading words + large clamp + narrow grid | Test copy at every breakpoint; reduce clamp max or rewrite |
| **Arbitrary z-index** (`999`, `9999`) | The AGEM semantic z-index scale (`docs/design-system/21-z-index.md`) |
| **Bounce / elastic easing** | Ease-out with the AGEM transition tokens (`cubic-bezier(0.4, 0, 0.2, 1)`) |
| **Pure black / flat grey text on tint** | Semantic tokens at full opacity; a darker shade of the fill's own hue |

## AGEM-specific tells (a generic tool would miss these)

| Tell | AGEM rule it breaks |
|---|---|
| **Plain white page background** | Page is `.gradient-bg` over `#F3F4F5` — every page, including login |
| **Squared or lightly-rounded buttons** | All buttons are full-pill (`9999px`); icon-only buttons are circles (`dgem-btn--icon`) |
| **Over-rounded cards/inputs** (24–40px radius "for softness") | Cards/inputs use AGEM radius tokens; only tags/buttons are full-pill |
| **Hardcoded hex** (`#121A38`, `#0058AB`, …) in component styles | Use `var(--color-*)` aliases / Tailwind (`bg-primary`, `text-foreground`) |
| **Icon fonts / Heroicons / Font Awesome / Material Icons** | Lucide React (`lucide-react`) only |
| **Non-Ubuntu font, or weight 700 on a heading, or 300 on body** | Ubuntu; 500 for headings, 400 body, 300 for hero/display only |
| **Reduced text opacity for "subtlety"** | Full-opacity semantic tokens (`text-muted-foreground`) |
| **Red as decoration, large turquoise fills, blue on static text** | Red = errors only, turquoise = small accent, blue = interactive only |
| **Odd pixel spacing** (3, 5, 7, 13) | Base-4 scale (4, 8, 12, 16, 24, 32, 40, 64) |
| **Custom header/sidebar built from scratch** | `.app-header`, `dgem-nav-link`, 306px sidebar |
| **Header search box or notifications bell with nothing behind it** | Both are opt-in: render them only when the app has the feature |
| **Native `<input type="date">`** | AGEM DatePicker component |
| **Card-in-card** | Restructure with spacing and section headings |
| **Border between modal header/body/footer** | Borderless modal sections (spacing-only separation) |
| **Missing dark-mode check** | Every color/component change must survive `class="dark"` |
| **No reduced-motion fallback** | Every animation needs `@media (prefers-reduced-motion: reduce)` |

## What a generic reviewer flags that AGEM intentionally keeps

Do **not** "fix" these — they are brand decisions:

- **The warm-neutral page background** (`#F3F4F5` + gradient). A generic tool calls the
  cream/sand/warm-neutral band an AI default. In AGEM it is the mandated brand
  background.
- **Full-pill buttons.** Generic advice caps button radius; AGEM pills are intentional.
- **A single fixed brand palette and one font (Ubuntu).** Generic advice says seed an
  OKLCH palette and pair fonts on a contrast axis. AGEM tokens and Ubuntu are fixed —
  never generate a palette or add a second typeface.
