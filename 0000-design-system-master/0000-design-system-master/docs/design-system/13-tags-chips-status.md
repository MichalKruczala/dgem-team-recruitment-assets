## Tags, Chips & Status Labels

### Tags

```html
<!-- Grey tag (default) -->
<span class="dgem-tag dgem-tag-grey">Category</span>

<!-- Dark tag -->
<span class="dgem-tag dgem-tag-dark">Label</span>

<!-- News tags -->
<span class="dgem-tag-new">NEW</span>
<span class="dgem-tag-updated">UPDATED</span>
```

| Tag Type | Background | Text | Font Size | Border Radius |
|----------|-----------|------|-----------|---------------|
| Grey | `--color-muted` | `--color-muted-foreground` | 12px | `9999px` (pill) |
| Dark | `--dgem-dark-blue` | `--dgem-white` | 12px | `9999px` (pill) |
| New | `--dgem-blue` | `--dgem-white` | 10px, uppercase | `9999px` (pill) |
| Updated | `--dgem-turquoise` | `--dgem-dark-blue` | 10px, uppercase | `9999px` (pill) |

### Status Labels

```html
<span class="dgem-status dgem-status-active">Active</span>
<span class="dgem-status dgem-status-on-hold">On hold</span>
<span class="dgem-status dgem-status-draft">Draft</span>
<span class="dgem-status dgem-status-scheduled">Scheduled</span>
<span class="dgem-status dgem-status-completed">Completed</span>
```

| Status | Fill | Border | Text |
|--------|------|--------|------|
| Active | `--color-green-50` | `--color-green-100` | `--color-green-700` |
| On hold | `--color-yellow-50` | `--color-yellow-100` | `--color-yellow-700` |
| Draft | `--grey-50` | `--grey-200` | `--grey-600` |
| Scheduled | `--color-blue-50` | `--color-light-blue-100` | `--dgem-blue` |
| Completed | `--grey-100` | `--grey-200` | `--grey-800` |
| Warning | `--color-yellow-50` | `--color-yellow-100` | `--color-yellow-700` |
| Error | `--color-red-50` | `--color-red-100` | `--color-red-700` |
| Inactive | `--grey-50` | `--grey-200` | `--grey-600` |

Every pill is a Figma semantic tint: the 50 step fills, the 100 step draws the
border, the 700 step writes. The tints are constant, so they do not flip in dark
mode; only the text tone has to clear AA, and each 700 does on the fill it sits
on (4.7:1 to 5.4:1 at 12px). The 500 steps do not, which is why no pill uses
one: `--color-green` reaches 3.90:1 on `--color-green-50` and
`--color-yellow-600` reaches 2.44:1 on `--color-yellow-50`.

An interactive card inverts its contents on hover. A status is data, not chrome,
so it keeps its own colours through that flip.

### Input Tag

The removable chip inside a multi-select, a filter bar, or a recipient field.
`.dgem-tag` is a read-only label; this one carries a value the user can take
back out.

```html
<span class="dgem-input-tag dgem-input-tag--primary">
  <span class="dgem-input-tag-label">Finance</span>
  <button type="button" class="dgem-input-tag-dismiss" aria-label="Remove Finance">
    <X size={12} />
  </button>
</span>
```

Seven tones: `--primary`, `--success`, `--warning`, `--danger`, `--grey`,
`--dark-grey`, `--light-grey`. Add `--rounded` for the pill shape. The default
is a soft rectangle, because a row of pills reads as buttons and these are
values.

The dismiss X is a real `<button>` with its own label and focus ring. Never
make the whole tag the remove target: a user who clicks a tag to read it should
not lose it.

### Chips

Pill-shaped interactive elements for filters:

```html
<span class="dgem-chip dgem-chip-default">Filter A</span>
<span class="dgem-chip dgem-chip-selected">Filter B</span>
```

| State | Background | Text |
|-------|-----------|------|
| Default | `var(--color-muted)` | `var(--color-foreground)` |
| Default:hover | `var(--color-border)` | `var(--color-foreground)` |
| Selected | `var(--color-foreground)` | `var(--color-background)` |
| Selected:hover | `#1E2548` light / `#E5E5E5` dark | inherited |

In light mode this renders the classic navy-on-white selected chip; in dark mode
the selected chip flips to a light pill with navy text so it stays the highest
contrast element in the group.

Height: `24px`, `border-radius: 9999px`, `font-size: 12px`.

### Switcher (Segmented Control)

A pill-shaped container with multiple segments. One segment is active (filled dark),
the rest are transparent. Use for mutually-exclusive filter sets (e.g. status filters).

```html
<div class="dgem-switcher" role="tablist">
  <button class="dgem-switcher-item dgem-switcher-item--active" role="tab" aria-selected="true">All</button>
  <button class="dgem-switcher-item" role="tab" aria-selected="false">Submitted</button>
  <button class="dgem-switcher-item" role="tab" aria-selected="false">Approved</button>
  <button class="dgem-switcher-item" role="tab" aria-selected="false">Rejected</button>
</div>
```

#### Width

**A switcher is as wide as its segments, never as wide as its container.** It is a
control, not a layout band: stretched across a panel it reads as a header strip and
the labels float in empty space. `.dgem-switcher` sets `width: fit-content` so a
flex or grid parent cannot stretch it.

Never put a width utility (`w-full`, `flex-1`, `flex` + `w-full`) on
`.dgem-switcher`, and never put `flex-1` on the segments. If a switcher genuinely
has to fill its container, for example two segments in a narrow sidebar, add
`dgem-switcher--fill`, which stretches the container and divides the segments
evenly.

```html
<!-- Don't: a width utility on the control -->
<div class="dgem-switcher w-full" role="tablist">...</div>

<!-- Do: the documented modifier -->
<div class="dgem-switcher dgem-switcher--fill" role="tablist">
  <button class="dgem-switcher-item dgem-switcher-item--active" role="tab" aria-selected="true">Needs review</button>
  <button class="dgem-switcher-item" role="tab" aria-selected="false">All</button>
</div>
```

#### Count badge

Add a `dgem-switcher-item__count` badge to show a per-segment count. It renders as
a fixed-size circle (`20×20px`, `border-radius: 50%`) at 12px, and inverts with
its segment when that segment is active.

```html
<div class="dgem-switcher" role="tablist">
  <button class="dgem-switcher-item dgem-switcher-item--active" role="tab" aria-selected="true">
    All <span class="dgem-switcher-item__count">12</span>
  </button>
  <button class="dgem-switcher-item" role="tab" aria-selected="false">
    Approved <span class="dgem-switcher-item__count">8</span>
  </button>
</div>
```

| Token | Value |
|-------|-------|
| Container background | `var(--color-background)` |
| Container border | `1px solid var(--color-border)` |
| Container padding | `2px` |
| Container border-radius | `9999px` (pill) |
| Item height | `28px` (`1.75rem`) |
| Item padding | `0 12px` (`0 0.75rem`) |
| Item font-size | `12px` (`0.75rem`) |
| Item border-radius | `9999px` |
| Inactive text colour | `var(--color-muted-foreground)` |
| Inactive hover bg | `var(--color-muted)` |
| Active background | `var(--color-foreground)` |
| Active text colour | `var(--color-background)` |
| Active font-weight | `500` |
| Count badge | `20×20px` circle, 12px type |
| Active count badge | `var(--color-background)` fill, `var(--color-foreground)` text |

The active segment is the foreground token, not the brand blue. A selected
filter is a state, not a link, and the control carries no blue anywhere else.
Its count badge follows the same inversion rather than keeping one brand-blue
detail on its own.

> **Rule:** Prefer the Switcher over standalone chips for status/category filters.
> Chips are still valid for multi-select tag clouds or removable filter tokens.
