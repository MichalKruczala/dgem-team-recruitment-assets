# AGEM product surfaces — layout archetypes

The AGEM design system is consumed by several apps. When you design or build UI, match
the target app's **archetype** so surfaces stay consistent across the platform. Every
app shares the same shell rules; they differ in density, primary components, and
register.

## Shared shell (all AGEM apps)

Every AGEM app uses the same viewport-locked shell — do not invent new page structures.

- **Header** — `.app-header`, height `64px`, `sticky top-0 z-40`, `flex-shrink: 0`.
  Logo → separator → app title → separator → `dgem-nav-link` items on the left; optional
  utility controls → logout → initials avatar on the right. **Primary navigation always
  lives in the header.** The global search field and the notifications bell are **opt-in**:
  include them only when the app has real global search or a real notification source,
  otherwise the right section is logout plus the avatar.
- **Sidebar** — optional, `306px` (collapses to `14px`), `bg #FAFAFA`. Add it **only**
  for hierarchical or content-heavy navigation (tree, filters, secondary lists). Flat
  apps (≤ 8 top-level pages) use header nav only, no sidebar.
- **Main** — `flex: 1; overflow-y: auto; padding: 32px`. This is the only region that
  scrolls.
- **Footer** — height `64px`, `flex-shrink: 0`, always visible.
- **Background** — `.gradient-bg` fixed overlay over `#F3F4F5`. Never white.

```
┌───────────────────────────────────────────────┐  h-screen, overflow-hidden
│ Header (.app-header, 64px, shrink-0)          │
├──────────┬────────────────────────────────────┤
│ Sidebar? │ Main (flex-1, overflow-y-auto, p-8) │
│ 306px    │                                     │
├──────────┴────────────────────────────────────┤
│ Footer (64px, shrink-0, always visible)       │
└───────────────────────────────────────────────┘
```

Reference: [`docs/design-system/16-navigation.md`](../../../../docs/design-system/16-navigation.md),
[`docs/design-system/04-spacing-layout.md`](../../../../docs/design-system/04-spacing-layout.md).

## Register: product vs brand

All four archetypes below are **product** surfaces — design *serves* the task. Prioritize
clarity, scan-ability, and low cognitive load over expressive/marketing flourish. Keep
color restrained (tinted neutrals + purposeful accent), reserve the AGEM accents for
meaning, and let data and structure carry the page.

## Operational dashboard

An observability and control plane: usage, spend, status, and governance.

- **Archetype:** data-dense admin dashboard. Header nav for top sections; sidebar as a
  filter/scope panel when a section has secondary lists.
- **Primary content:** metric summaries, tables (requests, sessions, records), usage and
  budget charts, `dgem-status` / `dgem-tag` for state (healthy / throttled / blocked),
  alert banners, governance checks.
- **Density:** high. `dgem-btn-sm` inside table rows and inline controls; `dgem-btn-md`
  for page-level actions. `16px` internal padding; `24px` between sections.
- **Color:** neutral surfaces; red strictly for over-budget / blocked / error states,
  green for healthy, turquoise only as a small accent. Use the 8-color chart palette in
  order — never invent chart colors.
- **Watch:** contrast on muted metric labels; do not bury the most important number
  under a generic hero-metric row.

## Authoring and management tool

Create, configure, and manage AGEM content and records.

- **Archetype:** hierarchical management app. Header nav + **sidebar** (tree / section
  drill-down) is the norm here because navigation is deep.
- **Primary content:** forms, editors, lists/tables of managed entities, detail panels,
  modals for create/edit/confirm, save-feedback pattern (green 3s) for inline saves.
- **Density:** medium. Generous `16–24px` field and section spacing; forms use `16px`
  between fields, `24px` between groups.
- **Components:** AGEM form controls (input, select, switch, DatePicker), pill buttons,
  borderless modal sections, confirmation dialogs (`max-w-md`) for data-loss actions.
- **Watch:** keep the user on the page after save; use headless primitives for complex
  selects/dialogs; never native `<input type="date">`.

## Collaborative session workspace

Facilitated, multi-participant sessions and boards.

- **Archetype:** focused workspace. Header nav; sidebar optional as a participant /
  agenda / section panel. Content area may be a canvas or step-driven flow.
- **Primary content:** session steps/stages, participant presence (initials avatars),
  cards for contributions (use real card affordance — not everything is a card),
  progress indicators, empty/waiting states between stages.
- **Density:** medium, more breathing room than the operational dashboard. Motion is welcome but quiet —
  stage transitions use AGEM transition tokens, always with a reduced-motion fallback.
- **Watch:** design the in-between states (lobby, waiting for others, session ended)
  as first-class, not afterthoughts. Presence and status use tokens, not decorative
  color.

## Content and search surface

Read and search AGEM documentation and knowledge.

- **Archetype:** content-heavy. Header nav + **sidebar** as a filter/list or navigation
  tree; main area is a reading pane.
- **Primary content:** search with results lists, article/reading layout,
  breadcrumbs, tags/chips for taxonomy, table of contents.
- **Density:** reading-optimized. **Cap body line length at 65–75ch.** Use the Ubuntu
  type scale for real heading hierarchy; `text-wrap: pretty` on prose.
- **Color:** the quietest surface — near-monochrome neutrals, accent only on
  interactive elements (links = blue) and taxonomy chips.
- **Watch:** contrast and line length are the whole game here; no card-in-card;
  don't decorate the reading surface.

## Choosing an archetype for an ambiguous surface

Pick by first match: (1) explicit task cue ("a usage dashboard", "a knowledge article");
(2) the surface in focus (what page/route is being worked on); (3) the app the code
belongs to. When in doubt between two, ask once. Then apply that archetype's density,
components, and color discipline on top of the shared shell.
