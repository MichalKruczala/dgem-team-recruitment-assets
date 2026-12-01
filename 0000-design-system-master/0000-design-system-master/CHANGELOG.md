# Changelog

All notable changes to this package are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.4.0] - 2026-10-14

### Added

- **`logo-agem-mark.svg` and `logo-agem-mark-white.svg`.** The AGEM symbol
  without the logotype, cut from the lockup's own paths.
- **Breadcrumb root.** `dgem-breadcrumb-root` and `dgem-breadcrumb-mark`: the
  footer trail now opens with the AGEM mark and the app name, linking home
  (`[mark] App Name > Section > Page`). On the home page the root is the whole
  trail. See `docs/design-system/16-navigation.md`.

## [1.3.0] - 2026-10-11

### Changed

- **The platform is AGEM.** Every name a person reads says AGEM: the logo, the favicon
  manifest, the email shell (`appName`, the logo `alt`, the "AGEM Team" sign-off), the
  specs, the prompts and the `dgem-design` skill. Identifiers keep their names, so
  `dgem-*` classes, `--dgem-*` tokens and `@dgem/design-system` work unchanged.
- **New logo, `logo-agem.svg`.** The mark is unchanged; the logotype under it reads AGEM.
- **Email logos are the AGEM lockup.** `src/assets/email/logo-agem-email-light.png` and
  `-dark.png` replace the DGEM pair, and `src/email/_logos.py` is regenerated from them.
  Every service copies that file, so copy it again to pick up the new mark.

### Added

- **`logo-agem-white.svg`, the dark mode logo.** The navy strokes turn white and the
  chevron keeps the brand light blue. Pair it with `logo-agem.svg` the way the spec in
  `23-logos.md` describes: `dark:hidden` on the standard asset, `hidden dark:block` on
  this one.

### Deprecated

- **`logo-dgem.svg` and `logo-dgem-white.svg`.** Both now carry the AGEM artwork, so an
  app that has not switched still shows the right name. Import `logo-agem.svg` and
  `logo-agem-white.svg` instead; the old names go in the next major release.

### Migration

- Swap `logo-dgem.svg` for `logo-agem.svg` and `logo-dgem-white.svg` for
  `logo-agem-white.svg` in every import.
- Copy `src/email/_logos.py` into each service that sends email.
- Replace "DGEM" with "AGEM" in user-facing copy. Leave domains, repository names,
  class names, tokens and environment variables as they are.

## [1.2.0] - 2026-09-29

### Added

- **The rest of the Figma palette.** `--dgem-grape`, `--dgem-violet`, `--dgem-green`,
  `--dgem-lime`, `--dgem-yellow`, `--dgem-orange`, `--dgem-red`, plus `--grey-900`. These
  are hues, not meanings: a status still comes from the semantic tokens. Each semantic
  colour also gains its 50 and 100 tints, and warning a 600 text step, because orange on
  pale orange misses AA.
- **The spacing scale ships as tokens.** `--spacing-01` to `--spacing-13`, the Figma
  `$spacing-*` table, mirrored in SCSS. A gap is now a name rather than a number.
- **Radio (`.dgem-radio`).** It had three lines of prose in the spec and no CSS at all.
  Same sizing and states as the checkbox, round, filled with a dot: the shape is what
  tells a user the choice is exclusive. `.dgem-choice` pairs either control with its
  label as one clickable row.
- **Checkbox indeterminate and invalid (`.dgem-checkbox-mixed`, `-invalid`).** The Figma
  set carries the full `States x Selected` matrix; the package had on and off.
- **Accordion (`.dgem-accordion*`).** A disclosure with a divider, a hover, and a caret
  that turns, so the state is readable without opening it. Spec in `14-cards.md`.
- **Breadcrumb (`.dgem-breadcrumb*`).** Where the page sits, not how the user got here.
  Past four levels the middle collapses to an ellipsis. Spec in `16-navigation.md`.
- **Tabs (`.dgem-tabs`, `.dgem-tab`, `.dgem-tab-count`).** Sections of one page, switched
  in place, with a count that inverts on the active tab. Spec in `16-navigation.md`.
- **Input tag (`.dgem-input-tag*`).** The removable chip inside a multi-select or filter
  bar, in seven tones and two shapes. `.dgem-tag` stays the read-only label.
- **Field message (`.dgem-field-message`) and `.dgem-textarea-error`.** The line under a
  field in four tones. Error is the only one that also recolours the control.
- **Tiny button (`.dgem-btn-xs`).** The fourth size from the Figma button set, 20px, for
  a row action or a toolbar. It is under the 24px target size, so never the only way to
  reach an action.
- **Compact switch (`.dgem-switch--sm`).** The Figma pill at 1:1, 24x12, for a table cell
  where the default would set the row height. The element stays 40x24: a 12px control is
  readable next to 14px body text and painful to hit, so only the paint shrinks.
- **Mixed switch (`.dgem-switch-mixed`).** The third state the Figma set carries: the
  track keeps its outline and the thumb gives way to a centred bar. It is for a switch
  governing several things that do not currently agree, a parent row over a list of
  per-item toggles, paired with `aria-checked="mixed"`. It is not a third value a user
  can pick.
- **Option switch (`.dgem-switch-option`, `.dgem-switch-option-label`).** Switch and label
  as one clickable row, 14px Regular on `--color-foreground`, dropping to
  `--color-muted-foreground` when the switch is disabled.
- **Loader (`.dgem-spinner`, `.dgem-loading`).** `19-progress.md` had specified one since
  the first release and the package never shipped it, so every app hand-rolled its own
  and the same wait was a 16px icon on one screen and a 48px ring on the next. The
  spinner is a three-quarter ring on `--color-primary` at 16, 24 or 48px; `--current`
  takes the ink of whatever it sits in, for a button; `.dgem-loading` is the centred
  block around it. Under `prefers-reduced-motion` the ring keeps turning, slowly, since
  it is the only signal that work is happening.
- **Matrix (`.dgem-matrix`, `.dgem-matrix-cell`).** The two-axis grid where the cell
  colour is the reading: impact against effort, likelihood against impact, value against
  risk. A cell carries a tone (`--green` to `--red`) and a level (`--1` to `--5`), and
  both mix into `--color-background` rather than sitting on it as a flat alpha. An alpha
  tint is why a matrix that reads as a heat map on a white page turns to mud on a navy
  one: 15 percent red over navy is a dark maroon, not a light red. Spec in
  `15-tables-pagination.md`.
- **Transactional email shell (`src/email/`).** The DGEM notification email, which until
  now every service kept its own near-copy of. `layout.js` builds the shell and the
  content blocks; `email_layout.py` is the Python mirror the backends actually send with.
  Three artifacts come out of `npm run build:email`: `dgem-email.html` (light inline plus
  a `prefers-color-scheme` dark block, the one to send) and a forced-light and forced-dark
  shell for previewing. Every value maps to a token, listed in `30-email.md`.
- **Dark email lockup (`src/assets/email/logo-dgem-email-dark.png`).** The white DGEM mark
  for a dark card, alongside the navy one. Both are PNG, because Gmail and Outlook refuse
  SVG, and both ship inline as base64 so a shell file needs no hosted image.
- **Chart tokens (`--chart-1` to `--chart-8`).** The ordered series palette from
  `02-colors.md` is now a token, not a table in a doc that every app retyped. Four of the
  eight are lifted in dark mode; the rest already read on navy. Also exposed as the
  Tailwind aliases `bg-chart-1` and friends, so a consumer app can stop redeclaring the
  palette in its own config.

- **Scope switch (`.dgem-scope-switch`, `.dgem-scope-menu`).** The header control that
  names the active tenant, for apps whose data is partitioned (Instances in the LLM
  Gateway, Workspaces in Synthetic Data). Both apps had grown their own copy; this is
  the shared one. Outlined with `--color-border-strong`, because the border is the only
  thing marking where the control is and the decorative token is 1.07:1 against the page
  background. There is deliberately no "all scopes" option: a cumulative view mixes
  records from scopes the caller may not belong to and leaves downstream actions
  ambiguous about where they land. A caller holding a single scope still gets the
  control, with `.dgem-scope-menu-note` explaining why the panel has nothing to pick.
  Spec: `docs/design-system/16-navigation.md`.
- `@dgem/design-system/fonts` export, for an app that wants the `@font-face`
  rules without the tokens.
- `src/assets/fonts/LICENSE-UFL-1.0.txt`, the Ubuntu Font Licence that must
  travel with the files.
- **Date range picker.** `dgem-daterange` with `-presets`, `-preset` (and
  `--active`), `-months`, `-month` and `-footer`, plus the day states
  `dgem-datepicker-day-range-start`, `-range-end` and `-in-range`. The band
  between the ends is a primary tint, so it follows the theme. The closed
  control is `dgem-daterange-control` (previous period, trigger, next period)
  with a compact 32px `dgem-daterange-trigger` sized to its label, and
  `-trigger-preset` / `-trigger-dates` for the preset name and the dates.
  Documented in `docs/design-system/12-forms.md`.

### Changed

- **Status labels, toasts and form controls now clear WCAG AA.** A contrast sweep of every
  rule that sets both a text and a background colour found eleven pairs below the 4.5:1 the
  AA minimum asks for 12px text, and the ratios were identical in both themes because those
  rules use constant tokens the `.dark` block never overrides. Warning was the worst at
  2.44:1 (`--color-yellow-600` on `--color-yellow-50`), the picked day in the date picker
  next at 2.28:1 (white on `--dgem-light-blue`). Each tint now carries a 700 text step
  (`--color-red-700`, `--color-yellow-700`, `--color-green-700`) that clears 4.7:1 to 5.4:1
  on its own 50 fill, the green solid fills behind white text move to the 700, and the
  picked day takes the `--color-primary` pair. `--color-yellow-600` stays in the ramp as a
  hue step and is no longer used as a label anywhere. Spec in `02-colors.md`,
  `13-tags-chips-status.md` and `18-toasts.md`.
- **Semantic text has four theme-aware aliases.** A status word with no fill under it
  (`.dgem-field-message`, `.dgem-error-text`, `.dgem-steprail-item--done`) used to take a
  constant token, so a colour chosen against white dropped to 2.25:1 on navy. It now takes
  `--color-success-foreground`, `--color-warning-foreground`, `--color-danger-foreground`
  or `--color-info-foreground`, each of which clears 4.5:1 on the page, card and background
  surface in both themes. The tinted steps stay for a chip that brings its own fill.
- **Control outlines are separated from separator hairlines.** `--color-border` sits around
  1.2:1 against its surface, which is right for a hairline between surfaces and wrong for
  the only thing showing where an input is, a rule WCAG 1.4.11 puts at 3:1. Input, select,
  textarea, checkbox, radio and search now take the new `--color-border-strong`, which
  clears 3:1 on all three surfaces in both themes. Every decorative border is untouched, so
  cards and tables keep their hairline. The light value is `#8A8A8A` rather than a ramp
  step: `--grey-400` is 2.52:1 and misses the bar, `--grey-500` clears it at 4.74:1 but a
  line that heavy reads as a filled box and leaves the field border darker than the label
  above it. The dark value sits higher than the light one because a pale line on navy
  reads weaker than a dark line on white at the same ratio.
- **An unchecked switch draws the same line as an unchecked checkbox.** Its OFF and MIXED
  outlines were on `--color-foreground`, which made them 17:1 against the surface: the
  loudest thing in the row, heavier than the label they belong to, and a second grey next
  to the checkbox and radio beside them. They now take `--color-border-strong`. Figma
  outlines the switch in the foreground colour, but it draws it on a component sheet with
  nothing beside it; on a form, three unchecked controls sit together and two of them
  agreeing is worse than none. The ON fill is unchanged and still carries the state, and
  the MIXED bar stays on the foreground token: the ring is the boundary, the bar is the
  state.
- **`.dgem-error-text` no longer animates with `both`.** The fill mode held the
  zero-opacity first frame wherever animations do not run, and an error message is the one
  string that must never depend on motion to be readable.

- **The palette is realigned with the Figma primitives.** The neutral ramp had drifted on
  every step and inverted at the end: `--grey-800` was `#A8A8A8`, lighter than `--grey-500`,
  so anyone walking the ramp hit a brightness jump in the middle. It is now the Figma
  scale, monotonic from 50 to 900. Warning moves from `#FEB100` to `#FF9C29` and success
  from `#17A34C` to `#178C3D`, the Warning/Success 500 steps Figma actually uses; danger
  was already right. Turquoise corrects to `#02CDC9`, the value the dark gradient tokens
  had been carrying all along. Every one of these was a hardcoded divergence, not a
  decision.
- **Status labels are rebuilt on tokens.** The nine hardcoded pastels are gone. Each pill
  is now a semantic tint: the 50 step fills, the 100 step draws the border, the 500 step
  writes. Spec in `13-tags-chips-status.md`.
- **The toast light mode carries a tone.** It hardcoded a green icon, so a warning and a
  failure looked identical. Pair `.dgem-toast-light` with `--success`, `--warning`,
  `--danger` or `--info`; the card stays neutral so a stack of toasts does not turn into
  a traffic light.
- **The active switcher segment is the foreground token**, not the brand blue. A selected
  filter is a state, not a link. Its count badge followed: it used to fill white on blue,
  which left one brand-blue detail in a control that carries no blue anywhere else, and
  it now inverts with its own segment. Both count badges also moved off 8.8px and 11px
  type onto the 12px floor the system sets everywhere else.
- **The switch is redrawn to the new Figma design.** ON is now filled with
  `--color-foreground` and its thumb takes `--color-background`, instead of the brand
  blue: an active switch should read as "set", not as a link. OFF became an outline,
  thumb included. The pair inverts on its own in dark mode, so the `.dark` override the
  old grey track needed is gone. The track is 48x24, and the whole geometry now derives
  from four custom properties, so a size is four numbers. The class contract is unchanged
  (`dgem-switch` + `dgem-switch-on`/`-off` around `dgem-switch-thumb`), so consumers pick
  the new look up without touching their code. Spec in `12-forms.md`.
- **Every item in a sidebar tree carries an icon.** A folder takes the open or closed
  folder glyph, a leaf takes one that says what the page is. The tree is the only
  navigation in a section, its labels are short and often similar, and the icon is what a
  reader scans on the way back to a page they have already visited, so a tree with icons
  on some rows and not others is worse than one with none.
- **The home page has no breadcrumb.** The footer bar stays and its left side is empty. A
  one-crumb trail naming the page the user is looking at is a label, not a path, and the
  root is the one screen with nothing above it. An empty trail renders nothing, not an
  empty `<nav>`. Both rules are in `16-navigation.md`.
- **`.dgem-switcher-item__count` grows past one digit.** `min-width` instead of a fixed
  `width`, with horizontal padding and a pill radius: one digit stays a circle, two or
  more no longer clip. Several apps had hand-rolled this; they can drop it now.
- **`.text-caption` is now part of the scale.** The 12px step for dense metadata, table
  captions and chart labels. Seven apps had each rebuilt it locally and two used the name
  without defining it, so their captions silently fell back to the body size.
- **Icons are wrapper-only.** `09-icons.md` no longer offers a direct Lucide import as an
  alternative. Every app resolves a glyph through one `<Icon name="...">` registry built
  from named imports, because the `icons` barrel cannot be tree-shaken: 580 KB minified
  against 10 KB on this fleet.
- **`03-typography.md` names the raw-Tailwind equivalents.** `text-xs` is `.text-caption`,
  `text-sm` is `.text-body`, `text-xl` is `.text-h2`, `text-2xl` is `.text-h1`, `text-3xl`
  is `.text-display`. Each pair resolves to the same size and line height, so an app has
  no reason to keep the unnamed step.
- **Ubuntu ships with the package.** Ubuntu (300, 400, 500, 700) and Ubuntu Mono
  (400, 700), normal and italic, latin and latin-ext, as woff2 in
  `src/assets/fonts/`, declared in the new `src/css/fonts.css`. `tokens.css`
  imports it in place of the Google Fonts `@import`, so every app that imports
  the design system or its tokens gets the fonts with no change on its side,
  and makes no request to Google: no visitor IP address goes to a third
  party, the app works where `fonts.googleapis.com` is blocked, and a CSP
  needs only `font-src 'self'`. Real italics replace the synthesised slant
  Markdown emphasis used before.
- **`dist/dgem.css` carries its fonts.** The build copies them to
  `dist/assets/fonts/`, where the bundle's relative `url()`s point.

### Fixed

- **The switcher stretched to the width of its container.** `.dgem-switcher` was
  `inline-flex`, which reads as content-width until the control sits in a flex or
  grid parent: `align-items: stretch` expands any child whose width is `auto`, so
  the pill spanned the whole panel and the labels floated in empty space. It looked
  like a header band rather than a control. Consumers patched it locally with
  `w-full` on the container and `flex-1` on the segments, which spread the same
  mistake instead of fixing it. The container now sets `width: fit-content`, which
  opts out of the stretch, and `.dgem-switcher--fill` is the documented way to span
  a container on purpose, dividing the segments evenly. Spec in
  `13-tags-chips-status.md`.
- **A bare `<code>` fell back to the browser's default monospace.** The package
  named `--font-mono` and the Tailwind preset mapped `fontFamily.mono`, but nothing
  in the shipped CSS put that family on the element. Consumers running Tailwind got
  it from preflight; the package is also documented for use without Tailwind, and
  there it rendered Courier or Menlo, which reads as a missing font rather than a
  deliberate one. `code`, `kbd`, `samp` and `pre` now take `var(--font-mono)` in
  `typography.css`, so both paths agree.
- **The x-height correction skipped the elements it was written for.** Ubuntu Mono
  sits 11% optically smaller than Ubuntu at the same size, which is why
  `font-size-adjust: 0.53` exists. It was scoped to `.font-mono` and the two prose
  selectors, so an unclassed `<code>` (a placeholder chip, an id in a table cell)
  still dropped a step below its neighbours. The selector list now matches the
  elements preflight switches to mono.
- **The SCSS mirror named a different mono stack.** `_variables.scss` listed
  `"Fira Code", "Consolas"` between Ubuntu Mono and the generic fallback while
  `tokens.css` and `tailwind.config.js` listed neither, so a machine with Fira Code
  installed rendered a different font through the SCSS path. All three agree again,
  and the sans stack lost the same way through `"Helvetica Neue", Arial`.
- **A link inside rendered Markdown was the one link in DGEM carrying a static
  underline.** `.dgem-prose a` set `text-decoration: underline`, while every other
  link in the system (`.dgem-link`, `.dgem-nav-link`, the sidebar, the footer) draws
  no rule at rest and sweeps one in on hover. The comment above that rule already
  claimed the two were identical; now they are. It takes the `.dgem-nav-link` sweep
  (`text-underline`, 600ms): the line appears, runs out to the right, comes back in
  from the left, and `forwards` holds it there while the pointer stays.
  `text-underline2` was the wrong one of the pair, because it ends hidden and leaves
  a hovered link with nothing under it. The gradient is `currentColor`, so the rule
  is the link's own blue rather than a navy line in light mode and a white one in
  dark, and the colour no longer changes on hover: the line is the feedback. The
  sweep fires on `:focus-visible` as well as `:hover`, so a keyboard user gets the
  same cue a mouse user does.
- **A Mermaid edge label kept the colour of the theme it was drawn in.** Mermaid 11
  nests the label as `g.edgeLabel > foreignObject > div.labelBkg > span.edgeLabel > p`
  and bakes a literal `background-color` onto the outer `g.edgeLabel` and onto that
  innermost `p`. `.dgem-mermaid` repainted the two middle levels and neither end, so
  after a theme flip every shape followed the tokens except the chip behind an edge
  label, which stayed a navy slab on a light page. Both ends are covered now, and a
  `p` inside a node or cluster label is held transparent so a baked colour cannot
  draw a second box behind node text. `.label p` is deliberately not in that list:
  an edge label is also wrapped in `g.label`, and at equal specificity it would strip
  the chip. Verified by flipping the theme without a re-render and confirming no
  element still resolves to a baked literal.
- **The realignment did not reach four places that kept a frozen copy of the old
  values.** `utilities.css` hardcoded every brand and semantic hex, so
  `.text-dgem-turquoise` painted `#00D5D0` while `var(--dgem-turquoise)` painted
  `#02CDC9`; the shortcuts read the tokens now. The scrollbar thumb sat on `#CCCCCC`
  and `#9A9A9A`, neither of which is a step on the ramp any more, and moves to
  `--grey-300` and `--grey-400`. The email shell carried `#666666`, `#E5E5E5`,
  `#9A9A9A` and `#00D5D0` in both `layout.js` and its Python mirror, against its own
  instruction that those tables mirror `tokens.css`. The forms, tags, progress,
  scrollbar and links specs still quoted pre-realignment hexes, forms still named
  `--color-border` on the control outlines that moved to `--color-border-strong`, and
  the switcher spec still described the brand-blue active segment that became the
  foreground pair.

- **Every link now uses the same sweep.** `.dgem-link` (the one a sidebar tree leaf
  uses) still ran `text-underline2`, which ends hidden, so a hovered tree item finished
  with nothing under it; and its gradient was pinned to `--color-foreground`, painting a
  navy rule under blue hovered text. Both now match `.dgem-prose a`: the `text-underline`
  sweep, and `currentColor` so the line is the link's own colour. `.dgem-nav-link` takes
  `currentColor` for the same reason. `text-underline2` stays defined for compatibility
  and is used by nothing.
- **Breadcrumb links join the sweep.** They were the last place in the package using
  `text-decoration: underline` on hover, the one motion a DGEM link never uses. They also
  gain an explicit pointer, and `.dgem-breadcrumb-text` arrives for a crumb that is
  neither a link nor the current page: putting the link class on a `<span>` promised a
  hover and a cursor the crumb could not keep.
- **Inline monospace reads at its own size.** Ubuntu Mono's x-height is 0.47em against
  Ubuntu's 0.53em, so at the same `font-size` it renders about 11 percent smaller than
  the text around it. `.dgem-prose code` then shrank it again to 0.85em, leaving an
  identifier inside a sentence at roughly three quarters of its neighbours. Inline code
  is now 1em, and `.font-mono`, `.dgem-prose code` and `.dgem-prose pre` carry
  `font-size-adjust: 0.53`, which pins the x-height to Ubuntu's ratio at any size. A
  mono run id in a table cell or next to `text-caption` stops reading a step small.

- **A theme flip no longer leaves form controls with the previous theme's border.**
  Every input, select, textarea, radio, search field and avatar transitioned
  `border-color`, and a transition on a colour that comes from a custom property latches
  at the old value when the token flips: the control kept its light border on a dark
  page until it was re-created or the page reloaded. Measured on `.dgem-input` after a
  flip to dark: `rgb(138,138,138)` where the token resolved to `rgb(129,137,194)`. The
  transitions now cover `box-shadow` and `width` only, so hover and focus still ease and
  the colour follows the theme immediately.

### Migration

Self-hosted fonts need nothing from an app. Apps may remove their own Google
Fonts `<link>` or `@import`, and the `fonts.googleapis.com` and
`fonts.gstatic.com` entries in their Content-Security-Policy.

## [1.1.1] - 2026-09-23

### Added

- **Checkbox and slider (`.dgem-checkbox*`, `.dgem-slider*`).** The two form controls the
  package was missing. The checkbox is for a value inside a form, the switch stays for a
  setting that takes effect the moment it is flipped. The slider is a track, a filled
  range, and a thumb; lay a native `input[type=range]` over it at zero opacity and the
  keyboard handling and screen reader semantics come free. Spec in `12-forms.md`.
- **Popover, tooltip, and side panel (`.dgem-popover*`, `.dgem-tooltip`, `.dgem-panel*`).**
  The floating layer below a modal. The popover is a panel anchored to a control, with no
  scrim and no focus trap. The tooltip is one line naming a control, and it **inverts in
  dark mode**, because navy on navy vanishes. The panel is a surface docked to an edge that
  stays open while the user works. Spec in `17-modals.md`.
- **`.dgem-scrim`.** The modal scrim on its own, for dialog code that already owns the
  positioning, the z-index, and the open and close animation of its overlay element and
  needs only the colour from us. `.dgem-modal-overlay` keeps doing all four, so apps that
  build their own dialog are unchanged. Same two values as the overlay, navy at 50% in
  light and black at 60% in dark, because a navy scrim over a navy page dims nothing.
  Spec in `17-modals.md`.
- **Step rail module (`.dgem-steprail*`).** The second shape a journey takes: a horizontal
  rail where every stage is an icon pill carrying a count of what it holds, with chevrons
  between them. It is a control, not the read-only indicator `.dgem-progress-step` gives a
  linear wizard, so any stage can be opened. The label collapses to nothing and expands on
  hover, focus, or when active; the active pill inverts to `--color-foreground` on
  `--color-background`, the same flip a filled button makes in dark mode. Spec in
  `19-progress.md`.
- **Sticky note module (`.dgem-sticky*`).** The workshop canvas primitive: a square of
  coloured paper with dark ink, in six papers (`--yellow`, `--pink`, `--blue`, `--green`,
  `--purple`, `--orange`) from the new constant `--sticky-*` tokens, plus `--sticky-ink`
  for the writing. **The paper does not flip with the theme**: a note is a physical object,
  so it stays a light square with dark ink in a dark room. The drag handle and the resize
  grip stay invisible until the note is hovered or focused, so a wall of notes reads as
  content rather than as controls. Spec in `14-cards.md`.
- **`logo-lumina-dark.svg`.** The dark-mode Lumina mark: the navy body turns white and
  the accent dots keep the brand light blue, so the module still reads as Lumina on a dark
  surface. The all-white `-white` variant flattens those dots, which made the assistant
  read as a generic glyph in a chat panel. Pair it with `logo-lumina.svg` through the
  usual `dark:hidden` / `hidden dark:block` swap.
- **Calendar and scheduler module (`.dgem-cal-*`, `.dgem-event*`).** The time grid
  (gutter, day columns, hour and half-hour rules, off-hours shading, the now line, the
  draft slot a user drags out) and the events drawn on it. An event carries a tone through
  one custom property, `--dgem-event-tone`, and the class derives the fill, the accent bar,
  and the label from it. Variants cover buffers (setup and teardown), striped blocked
  periods, outlined informational periods, and the muted block shown to someone who may
  not read its contents. The month view gets `.dgem-cal-day`, `.dgem-cal-daynum`, and
  `.dgem-cal-pill`, which take the same tones.
  **Tints mix the tone into `--color-background`, never into white**: mixing into white
  froze a chip light, so an approved session rendered as a pale slab with unreadable text
  on a dark page.
- **`safelist: [{ pattern: /^dgem-/ }]` in the Tailwind preset.** The package ships its
  component classes inside `@layer components`, which Tailwind purges against the scanned
  source. A class the app composes at runtime (``dgem-event--${tone}``) or renders from
  stored content never appears there, so it was being dropped from the build and the
  component silently lost its styling. Consumers no longer need their own safelist.
- **Markdown module (`.dgem-prose`).** One class styles a whole block of rendered
  Markdown from tokens: headings with page rules, lists, tables, quotes, inline code
  and code blocks, links, and images. `.dgem-prose--compact` flattens the heading scale
  for model output inside a card or a chat bubble. Ships `.dgem-prose-table` (the scroll
  container for a wide table), `.dgem-prose-anchor` (the hover-only heading deep link),
  and `.dgem-doc-preview` (the live-snippet canvas, on `--color-background` rather than a
  hardcoded white). Consumers stop hand-styling every Markdown element.
- **Mermaid module (`.dgem-mermaid`).** Mermaid freezes its own palette into the SVG at
  render time, so a diagram rendered in light mode stayed a white slab on a navy page.
  The module repaints the SVG from the tokens: frame on `--color-card`, cluster bands on
  `--color-muted`, nodes on `--color-background`, edges and arrowheads on
  `--color-muted-foreground`, all text on `--color-foreground`. Covers flowchart,
  sequence, class, state, ER, gantt, and pie. One rendered SVG now serves both themes
  with no re-render. `.dgem-mermaid-frame` is the bordered panel and
  `.dgem-mermaid-control` the translucent floating zoom control. The module is the only
  place in the system that uses `!important`, because mermaid writes colours inline.

### Changed

- **Semantic colour aliases in the Tailwind preset now accept an opacity modifier.**
  `primary`, `foreground`, `background`, `border`, `muted`, `card`, `accent`,
  `destructive`, `ring`, and their `-foreground` pairs resolve through
  `color-mix(in srgb, var(--color-x) calc(<alpha-value> * 100%), transparent)` instead of a
  bare `var(--color-x)`. `bg-primary` is unchanged; `bg-primary/10` now works instead of
  silently rendering at full strength. This is what lets an app drop a hand-written mirror
  of the tokens and read them straight from the package.

### Documentation

- The checkbox and slider specs live in `12-forms.md`; the popover, tooltip, side panel,
  and scrim specs in `17-modals.md`, next to the modal they sit below.
- The sticky note spec lives in `14-cards.md` and the step rail spec in `19-progress.md`,
  next to the components they sit beside.
- The logo docs (`23-logos.md`, `00-platform-identity.md`) describe when to reach for
  `logo-lumina-dark.svg` instead of the all-white variant.
- Two specs for the new modules, `28-markdown-mermaid.md` and `29-calendar.md`, both
  indexed in the docs README, with matching scoped Copilot rules in
  `.github/instructions/markdown-mermaid.instructions.md` and
  `.github/instructions/calendar.instructions.md`.

## [1.1.0] - 2026-09-23

Dark mode: every `--color-*` alias already switched on `.dark`, this release makes the
components, assets, and gradient follow.

### Added

- **Dark variant of `.gradient-bg`**: the exact structural mirror of the light overlay.
  Same two layers, geometry, and rainbow stops; the centre veil flips from white to dark
  navy (`#0E1430`) and the band drops from 12% to 10% opacity. One `.gradient-bg` div
  serves both themes. The Figma dark-gradient proposal is tokenized as six constant
  tokens (`--gradient-dark-base/-start/-end/-glow-primary/-glow-cyan/-glow-grape`),
  mirrored in `tokens.css`, `tailwind.config.js`, and `_variables.scss`, for apps that
  want the glow treatment. Page-level use only; never inside cards, tables, modals,
  inputs, or form fields.
- **Dark scrollbar tones.** `.dgem-scrollbar` thumbs switch to `#2A3260` (hover `#3D477F`)
  in dark mode.
- **Dark button overrides.** Navy-based buttons flip in dark mode so they stay visible on
  navy surfaces: `--filled` becomes a white pill with navy text, `--outlined` and
  `--ghost` use the foreground token, and the blue text/outline variants move to light
  blue. Mirrors the interactive-card hover flip that already existed.
- **White logo assets.** `logo-dgem-white.svg` and `logo-cap-small-white.svg` for dark
  surfaces; consumers swap them with `dark:hidden` / `hidden dark:block`.
- **`darkMode: "class"` in the Tailwind preset**, so `dark:` utilities work out of the box
  and match the `.dark` selector in `tokens.css`.
- **More dark component overrides** found in the dark token audit: `.dgem-card` border
  uses `var(--color-border)` (the black 6% hairline vanished on navy); the select chevron
  swaps to a light stroke; the switch OFF track recedes to `#2A3260`; the progress bar
  track and pending/disabled steps recede to muted surfaces with a light-blue fill;
  date picker outside/disabled days use `--grey-600`; the modal scrim deepens to
  `rgba(0, 0, 0, 0.6)`.
- **The canonical DGEM favicon set** in `assets/favicons/`: `favicon.ico`, the 16, 32,
  180, 192, and 512 PNGs, and `site.webmanifest` carrying the brand `theme_color` and
  page `background_color`. The package is CSS-only, so each app copies the folder into
  its own `public/favicons/` instead of shipping its own icons.

### Changed

- **`.dgem-link-light` is adaptive.** It now uses `--color-foreground` with a
  `--color-primary` hover, identical in light mode, readable in dark mode.
- **`.dgem-chip-selected` and `.dgem-tag-dark` are adaptive**: `--color-foreground` on
  `--color-background`, so they flip with the theme and stay the highest contrast element.
- **Status label text meets WCAG AA.** `active` text is now `#166534`, `on-hold`/`warning`
  `#92400E`, `error` `#C0001C`; the old green/yellow tones sat below 4.5:1 on their pastel
  fills. The pending progress step moved from grey-600 to grey-700 for the same reason.
- **`--color-muted-foreground` (light) is grey-700**, not grey-600: 600 lands at 4.4:1 on
  the warm grey page background, just under the WCAG AA minimum for 14px text.

### Fixed

- **Button label size.** `.dgem-btn` was rendering its label a step larger than the spec.
- **Table cells align to the top**, so a row with one wrapped value no longer floats its
  short cells in the middle of the row.

### Documentation

- The dark theme spec (`22-dark-theme.md`) documents the dark gradient and the mandatory
  header theme switch with its persistence contract (user settings or the `dgem-theme`
  storage key, applied to `<html>` before first paint).
- The navigation spec (`16-navigation.md`) adds the theme switch to the header right
  section, directly before the avatar. It is exempt from the opt-in rule for utility
  controls.
- The logo spec (`23-logos.md`) gains the favicon set and the per-theme logo swap rule.

## [1.0.10] - 2026-09-04

### Added

- **`.dgem-modal--wide`.** A third modal width, for a working surface rather than a dialog:
  a table, an editor, a row per item. It tracks the viewport (`min(80vw, 90rem)`) so long
  values stay on one line and stops at `90rem` so rows do not become unreadable on a large
  display. Reach for it only when the standard width forces truncation.

### Changed

- **A long select option clips instead of wrapping.** The option height is fixed, so a
  wrapped label spilled out of the box; it now ends in an ellipsis.
- Updated the ball logo asset.

### Documentation

- `17-modals.md` carries the width variant table (standard, wide, confirm) and the rule
  for picking one.
- The header search field and the notifications bell are documented as opt-in: keep them
  only when the app has real global search or a real notification source.
- Page titles and navigation labels are Title Case, everything else sentence case, and the
  sidebar section label above a tree menu is never uppercased in CSS.

## [1.0.9] - 2026-07-30

### Added

- **`/dgem-reference` slash command** (`.github/prompts/dgem-reference.prompt.md`). A
  resource-priority contract for building DGEM UI: it makes `0000-design-system` the
  canonical source of truth for tokens, classes, components, and rules, and treats
  `0000-ui-skeleton` as an optional supporting reference (used only when available) for
  how the design system is assembled into working UI patterns. When the two disagree, the
  design system wins. Target apps are used only for domain requirements, data, routes, and
  behavior; their styling, wrappers, custom icons, stack, and legacy packages are ignored.

## [1.0.8] - 2026-07-28

### Changed

- **Header height is now `64px`** (`.app-header`, previously `56px`). The top bar now
  matches the 64px app-shell footer, so the top and bottom chrome share one height. The
  navigation and spacing docs, the `dgem-design` skill references, and the layout prompts
  were updated to the new value.

## [1.0.7] - 2026-07-23

### Fixed

- **User menu (`dgem-user-*`) alignment.** The account avatar and its dropdown now
  read as one connected surface:
  - Avatar initials are centered again — `.dgem-user-avatar-inner` is now
    `box-sizing: border-box` with `line-height: 1`, so its border no longer inflates
    the circle off-center (and no longer widened the avatar past the bridge's 33px).
  - The active avatar drops its downward drop shadow (keeps only the 1px outline ring)
    so it no longer casts a visible ledge onto the connected menu.
  - The menu now overlaps the avatar by 1px (`top: calc(100% - 1px)`) instead of
    leaving a 2px gap, keeping the shared right outline continuous.
  - The seam filler (`::before`) and concave fillet (`::after`) were realigned to the
    avatar's edges so the outline flows smoothly into the panel.

## [1.0.5] - 2026-07-17

### Added

- **`dgem-design` agent skill.** A design skill for AI coding agents now lives at
  `.github/skills/dgem-design/`. It is built on the open-source Impeccable design skill
  and tuned to the DGEM design system. It teaches an agent to design DGEM interfaces
  against the tokens and brand rules: the agent loads the skill on demand, reads the
  spec in `docs/design-system/`, applies the ten DGEM non-negotiables, and checks its
  work before shipping.
- **Two skill references.** `reference/product-surfaces.md` maps the four product
  archetypes (operational dashboard, authoring and management tool, collaborative
  session workspace, and content and search surface) to concrete layouts on the shared
  app shell. `reference/anti-slop.md` lists the interface tells to avoid and the DGEM
  pattern to use in each case.
- **Ten slash commands** under `.github/prompts/`: `/dgem-craft`, `/dgem-audit`,
  `/dgem-critique`, `/dgem-polish`, `/dgem-typeset`, `/dgem-layout`, `/dgem-distill`,
  `/dgem-harden`, `/dgem-clarify`, and `/dgem-adapt`.
- **`docs/design-system/27-ai-design-skill.md`** documents the skill, its references,
  and the commands, and the reference README now links to it.

### Changed

- `AGENTS.md` and `.github/copilot-instructions.md` now point agents to the design skill
  and its commands.

## [1.0.4] - 2026-06-26

### Fixed

- **Browser compatibility (Safari/iOS).** Added the missing `-webkit-` prefixes in
  the source CSS (the build already autoprefixed `dist/dgem.css`; this makes the
  source files self-correct and clears editor warnings):
  - `.dgem-select` – `-webkit-appearance` now precedes the standard `appearance`.
  - `.dgem-datepicker-title`, `.dgem-datepicker-weekday` – added `-webkit-user-select`.
  - `.dgem-modal-overlay` – added `-webkit-backdrop-filter`.

## [1.0.3] - 2026-06-26

### Added

- `.dgem-card--shadow` modifier – opt-in multi-layer elevation (`var(--shadow-card)`)
  for cards that need resting shadow.

### Changed

- Cards are now **flat by default** (no resting shadow). The `14-cards.md` spec
  was corrected to match the CSS (it previously documented a default shadow that
  the component did not apply); elevation is now opt-in via `.dgem-card--shadow`.
- **Docs validated against the 1.0.2 token migration.** Corrected dark-mode
  values in `22-dark-theme.md` (page background `#0E1430`, content surfaces
  `#121A38`, sidebar/cards `#182044`), added the `--color-page-bg` alias row to
  `02-colors.md`, and updated `12-forms.md`, `13-tags-chips-status.md`,
  `14-cards.md`, and `15-tables-pagination.md` to the adaptive `--color-*`
  tokens. Fixed the stale `var(--color-grey-100)` reference and the incorrect
  switcher active-colour annotation in the spec.

## [1.0.2] - 2026-06-26

### Fixed

- **Build** – `npm run build` no longer fails. The Tailwind CLI errored on
  `@layer components` (no matching `@tailwind components` in the input) and, even
  when present, purged every `dgem-*` class because `content` is empty. The build
  now bundles `src/index.css` via PostCSS (`postcss-import` + `autoprefixer` +
  `cssnano`), flattening `@layer` so the standalone `dist/dgem.css` contains all
  component classes. See `scripts/build.js`.
- **Lint** – `npm run lint` no longer fails with `stylelint: command not found`.
  Added `stylelint` + `stylelint-config-standard` and a `.stylelintrc.json`
  tuned to the codebase conventions.
- `.dgem-switcher-item:hover` – fixed undefined `var(--color-grey-100)` token
  (the alias does not exist); now uses `var(--color-muted)`.
- `package.json` `version` synced with the release tag.

### Changed

- **Dark mode** – migrated the component styles in `src/css/components.css` from
  hardcoded hex colors (164 occurrences) to design tokens. Neutral surfaces,
  text, and borders now use the adaptive `--color-*` aliases so they respond to
  `class="dark"`; brand and status colors use the constant brand/semantic tokens.
  Light appearance is preserved.
- `tokens.css` – added a dark-theme value for `--color-page-bg` so the page
  background darkens in dark mode.
- **Component CSS split** – `src/css/components.css` is now a barrel that
  `@import`s topic partials in `src/css/components/` (`buttons.css`, `forms.css`,
  `data-display.css`, `feedback.css`, `navigation.css`, `modals.css`). The public
  `./components` export and the built `dist/dgem.css` are unchanged (verified:
  every selector has identical computed declarations).
- **Docs** – aligned all documentation and source comments to the canonical
  package name `@dgem/design-system` (previously a mix with `@dgem/tailwind-css`).
  Updated `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/design-system/*`, and
  `.github/instructions/*` (plus `.github/copilot-instructions.md`) to reflect the
  new source layout and build/lint setup.

### Removed

- **Icon-font CSS** – deleted the deprecated `src/css/icons.css` and
  `src/css/material-symbols.css` (icon fonts were already replaced by Lucide
  React) and their orphaned font assets under `src/assets/fonts/`
  (`dgem-icons*`, `dgem-icons-legacy*`, `MaterialSymbolsOutlined.*`, ~4 MB).
- **`./icons` package export** – removed from `package.json` (the file it pointed
  at no longer exists). This is the only breaking change in this release; nothing
  in the platform imported it.

## [1.0.1]

### Fixed

- `.dgem-tag`, `.dgem-tag-new`, `.dgem-tag-updated` – `border-radius` changed
  from `0.25rem`/`0.125rem` (square) to `9999px` (pill) to match the design
  system's pill-shaped language used by chips, status labels, and buttons.
- `.dgem-btn-md` – font-size changed from `0.875rem` (14px) to `1rem` (16px)
  per the button sizing spec.
- `.dgem-table th`, `.dgem-table td` – padding changed from `0.75rem 1.25rem`
  (12px 20px) to `0.75rem 1rem` (12px 16px) per the table spec.
- `.dgem-progress-step-pending` – background changed from `#FFFFFF` to
  `#E5E5E5` per the progress indicator spec.
- `.dgem-switcher-item__count` – changed from pill (`min-width` + horizontal
  padding + `border-radius: 9999px`) to a fixed-size circle (`width: 1.25rem`,
  `height: 1.25rem`, `border-radius: 50%`, no padding).
- `docs/design-system/13-tags-chips-status.md` – added explicit Border Radius
  column (`9999px (pill)`) to the Tags spec table so agents know tags are pills.
  Updated Switcher token table and count badge description to match CSS.

### Added

- `AGENTS.md` as the single source of truth for AI coding agents (Cursor, Codex,
  Aider, Claude Code, Copilot). Covers package overview, non-negotiable rules,
  source layout, edit locations, mirroring rule, workflow, and verification
  commands.
- `docs/design-system/` directory containing the visual specification split into
  27 per-topic files (colors, typography, spacing, components, etc.) for
  token-efficient agent loading.
- `docs/design-system/README.md` index with three loading tiers (always-load
  foundations, optional foundations, components), loading recipes per task type,
  and an explicit agent workflow.
- `.github/copilot-instructions.md` for repo-wide GitHub Copilot rules.
- `.github/instructions/` directory with 9 scoped instruction files
  (`foundations`, `buttons`, `forms`, `modals`, `navigation`, `data-display`,
  `feedback`, `icons-logos`, `package-internals`). Each uses an `applyTo` glob
  so VS Code Copilot loads the right one based on the file being edited.
- `CLAUDE.md` as a thin pointer to `AGENTS.md`.
- `CHANGELOG.md` (this file).

### Changed

- `README.md` rewritten to focus on npm package consumers (install, exports,
  usage, asset imports). Removed duplicated agent and design system content.
- Heading numbering stripped from all 27 per-topic files in
  `docs/design-system/`. Headings now use plain topic names instead of
  `## 3. Color System` etc., giving stable kebab-cased anchors.
- Cross-references between topic files now use relative file paths instead of
  the legacy `§N.M` notation.
- Stale anchor `(#22-css-imports)` in `25-css-architecture.md` replaced with a
  link to `01-package-integration.md`.

### Removed

- `DESIGN_SYSTEM_CONSTITUTION.md`. Its content was split into
  `docs/design-system/*.md`. The discovery surface is now `AGENTS.md` and
  `docs/design-system/README.md`.

### Notes

- No design tokens, rules, or component specifications were modified. Only the
  documentation structure, headings, and cross-references changed.
- Agent guidance is no longer duplicated across multiple files. `AGENTS.md` is
  canonical; `CLAUDE.md` and `.github/copilot-instructions.md` defer to it.

## [1.0.0]

- Initial public release.

---
*End of Document*
