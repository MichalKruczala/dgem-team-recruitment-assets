## Form Controls

### Input Fields

```html
<div class="dgem-form-group">
  <label class="dgem-label">Field Label</label>
  <input class="dgem-input" placeholder="Enter value..." />
</div>

<!-- Error state -->
<input class="dgem-input dgem-input-error" />
<span class="dgem-error-text">This field is required</span>
```

| Property | Value |
|----------|-------|
| Height | 40px |
| Padding | 8px 12px |
| Border | 1px solid `--color-border-strong` (`#8A8A8A`) |
| Box shadow | `0 1px 3px 0 rgba(0,0,0,0.06)` |
| Border radius | **4px** (`0.25rem`) |
| Font size | 14px |
| Focus border | `#1DB8F2` (AGEM Light Blue) |
| Focus shadow | `0 0.5px 2px rgba(0,0,0,0.05)` |
| Error border | `--color-destructive` (`#E30021`) |
| Disabled | `opacity: 0.5`, `cursor: not-allowed`, muted background |

### Text Areas

```html
<textarea class="dgem-textarea" rows="4"></textarea>

<!-- Rounded variant -->
<textarea class="dgem-textarea dgem-textarea-round"></textarea>
```

| Property | Value |
|----------|-------|
| Min height | 80px (5rem) |
| Padding | 12px |
| Border radius | 4px (default) / 16px (.dgem-textarea-round) |

Add `dgem-textarea-error` when the value is invalid, the same treatment
`dgem-input-error` gives an input.

### Field Messages

The line under a field, in four tones: `dgem-field-message` plus `--info`,
`--warning`, `--success`, or `--error`.

```html
<p class="dgem-field-message dgem-field-message--warning">
  <AlertTriangle size={12} /> This name is already taken by an archived project.
</p>
```

Error is the only tone that also recolours the control. Info, warning and
success are commentary: a field that turns orange while someone is still typing
reads as broken. `dgem-error-text` stays as the short form for the error case.

### Selectors / Dropdowns

Use the `dgem-select` class for native `<select>` dropdowns:

```html
<select class="dgem-select">
  <option value="">Select option</option>
  <option value="a">Item A</option>
</select>

<!-- Error state -->
<select class="dgem-select dgem-select-error">...</select>
```

| Property | Value |
|----------|-------|
| Height | 40px |
| Padding | 8px 36px 8px 12px (right space for chevron) |
| Border | `1px solid var(--color-border-strong)` |
| Border radius | 4px |
| Box shadow | `0 0.5px 2px rgba(0,0,0,0.05)` |
| Font | Ubuntu Regular, 14px, `var(--color-foreground)` |
| Placeholder color | `#8D8D8D` |
| Focus border | `#1DB8F2` (AGEM Light Blue) |
| Chevron | Inline SVG arrow, `#121A38`, 20px, right-aligned |
| Error border | `--color-destructive` (`#E30021`) |
| Disabled | `opacity: 0.5`, `cursor: not-allowed` |

For custom dropdown overlays (headless UI), match these list specs from Figma:

| Property | Value |
|----------|-------|
| Dropdown border radius | 8px |
| Dropdown surface | `var(--color-background)` |
| Dropdown shadow | `0 4px 10px rgba(0,0,0,0.07), 0 0 0 1px var(--color-border)` |
| Dropdown padding | 4px |
| Item padding | 6px 10px |
| Item text | Ubuntu Regular, 14px, `var(--color-foreground)` |
| Item hover/active | `background: var(--color-muted)`, rounded 6px |

Support these behaviors: single-select, multi-select (chips display), searchable dropdown, placeholder text.

### Checkboxes

Class: `dgem-checkbox`, plus `dgem-checkbox-on` when ticked. The tick is a Lucide
`Check` sized by the box.

| Property | Value |
|----------|-------|
| Size | 16x16px |
| Radius | 4px |
| Unchecked | `background: var(--color-background)`, `border: 1px solid var(--color-border-strong)` |
| Hover | `border-color: var(--color-primary)` |
| Checked | `background` and `border` `var(--color-primary)`, tick in `var(--color-primary-foreground)` |
| Focus | `outline: 2px solid var(--color-ring)`, offset 2px |
| Disabled | `opacity: 0.5` |

Use a checkbox for a value inside a form, one the user confirms by submitting.
Use a switch when the change takes effect the moment it is flipped.

**Indeterminate** (`dgem-checkbox-mixed`): a parent box over children that do
not all agree. Same fill as checked, with a bar instead of a tick. Set
`aria-checked="mixed"` with it. It is a reported state, never a value the user
can choose.

**Invalid** (`dgem-checkbox-invalid`): the box carries the error, so a failed
required checkbox is visible without reading the message under it. Combine it
with `-on` or `-mixed` and the fill goes red too.

### Radio Buttons

Class: `dgem-radio`, plus `dgem-radio-on` when selected and
`dgem-radio-invalid` when the group failed validation.

| Property | Value |
|----------|-------|
| Size | 16x16px |
| Shape | `border-radius: 9999px` |
| Unselected | `background: var(--color-background)`, `border: 1px solid var(--color-border-strong)` |
| Hover | `border-color: var(--color-primary)` |
| Selected | 8px inner dot in `var(--color-primary)`, border follows |
| Invalid | Border and dot in `var(--color-red)` |
| Focus | `outline: 2px solid var(--color-ring)`, offset 2px |
| Disabled | `opacity: 0.5` |

The shape is what tells a user the choice is exclusive, so never square a radio
or round a checkbox. A radio group needs a `role="radiogroup"` wrapper with a
label, and arrow keys have to move between the options.

### Checkbox and Radio Rows

`dgem-choice` wraps a control and its `dgem-choice-label` into one clickable
row, and dims the label when the control is disabled.

```html
<label class="dgem-choice">
  <button type="button" role="checkbox" aria-checked="true" class="dgem-checkbox dgem-checkbox-on">
    <Check />
  </button>
  <span class="dgem-choice-label">Email me when the run finishes</span>
</label>
```

### Switch / Toggle

Classes: `dgem-switch` on the control, plus `dgem-switch-on`, `dgem-switch-off`,
or `dgem-switch-mixed`, wrapping a `dgem-switch-thumb`. Add `dgem-switch--sm`
for the compact size.

| Property | Default | `--sm` |
|----------|---------|--------|
| Element | 48x24px | 40x24px |
| Track | 48x24px | 24x12px, centred in the element |
| Thumb | 20px, 2px inside the track, travel 24px | 10px, 1px inside, travel 12px |
| Outline weight | 2px | 1px |
| Mixed bar | 12x4px | 6x2px |

Colour is the same at both sizes:

| State | Value |
|-------|-------|
| On | Track filled `var(--color-foreground)`, thumb `var(--color-background)`, right |
| Off | Track and thumb are outlines in `var(--color-border-strong)`, thumb left |
| Mixed | Track outline in `var(--color-border-strong)`, thumb replaced by a centred bar in `var(--color-foreground)` |
| Focus | Track outline and a ring in `var(--color-ring)`; thumb and bar follow |
| Disabled | `opacity: 0.5`, `cursor: not-allowed` |

The default is the everyday control: a settings row, a form, a toolbar next to
a `dgem-switcher`. Reach for `--sm` in a table cell, where a 24px control would
set the row height. Its pill is half the size but the element is not: a 12px
control is readable next to 14px body text and painful to hit, so the element
stays 40x24 and only the paint shrinks.

On is the only filled state, and it takes the foreground token rather than the
brand blue, so an active switch reads as "set" rather than as a link. The pair
of foreground track and background thumb inverts on its own in dark mode, the
same flip a filled button makes.

Off and Mixed outline on `--color-border-strong`, the same line the checkbox
and the radio draw. Figma outlines the switch in the foreground colour, but it
draws it on a component sheet with nothing beside it; on a form that line is
the loudest thing in the row, heavier than the label it belongs to, and it puts
two different greys on three unchecked controls sitting next to each other. The
Mixed bar stays on the foreground token: the ring is the boundary, the bar is
the state.

Mixed is for a switch that governs several things which do not currently agree,
for example a parent row over a list of per-item toggles. Set
`aria-checked="mixed"` with it; do not use it as a third user-selectable value.

```html
<button type="button" role="switch" aria-checked="true" class="dgem-switch dgem-switch-on">
  <span class="dgem-switch-thumb"></span>
</button>

<button type="button" role="switch" aria-checked="false" class="dgem-switch dgem-switch--sm dgem-switch-off">
  <span class="dgem-switch-thumb"></span>
</button>
```

Switch with a label, as one clickable row:

```html
<label class="dgem-switch-option">
  <button type="button" role="switch" aria-checked="false" class="dgem-switch dgem-switch-off">
    <span class="dgem-switch-thumb"></span>
  </button>
  <span class="dgem-switch-option-label">Send me a weekly summary</span>
</label>
```

The label is 14px Regular on `var(--color-foreground)` and drops to
`var(--color-muted-foreground)` when the switch is disabled.

### Slider

Classes: `dgem-slider` wrapping `dgem-slider-track` > `dgem-slider-range`, plus a
`dgem-slider-thumb`.

| Property | Value |
|----------|-------|
| Track height | 4px, `var(--color-muted)` |
| Filled range | `var(--color-primary)` |
| Thumb | 16px, `var(--color-background)` with a 2px `var(--color-primary)` ring |
| Focus | 4px halo, the primary token at 20% |
| Disabled | `opacity: 0.5` on the wrapper |

Lay a native `input[type=range]` over the track at zero opacity. It carries the
keyboard handling and the screen reader semantics, so neither has to be written
by hand. Always show the current value next to the slider: a position on a track
is not a number.

### Search Bar

Inline search used in page headers and toolbars. Uses the `dgem-search` component class.

**Structure:**
```html
<div class="dgem-search">
  <Search size={16} className="text-muted-foreground" />
  <input
    type="text"
    placeholder="Search…"
    class="bg-transparent outline-none text-body2 w-48 placeholder:text-muted-foreground"
  />
  <!-- Clear button – animated width + opacity toggle -->
  <button class="transition-all duration-200 ease-in-out text-muted-foreground hover:text-foreground …">
    <X size={14} />
  </button>
</div>
```

**Styling (via `dgem-search` class):**
- Pill-shaped (`border-radius: 9999px`)
- Surface background (`var(--color-background)`), `1px` border (`--color-border-strong`)
- Flex layout with `gap: 0.5rem`, `padding: 0.25rem 0.75rem`
- On hover / focus-within: border color transitions to `--color-ring`
- Input is unstyled (`bg-transparent`, `outline-none`), `w-48` default width
- Search icon: `<Search size={16} />`, `text-muted-foreground`
- Clear button: `<X size={14} />`, always rendered but hidden via `opacity-0 w-0 overflow-hidden` when input is empty; visible via `opacity-100 w-4` when input has value; animated with `transition-all duration-200 ease-in-out`

**Rules:**
1. Always debounce the search input (300ms recommended) before triggering API calls.
2. Clear button must animate in/out – never use conditional rendering (`{value && …}`), keep the element in DOM and toggle width + opacity classes.
3. Placeholder text uses `text-muted-foreground`.
4. The `dgem-search` wrapper handles all border, radius, and padding – do **not** add `dgem-input` classes to the inner `<input>`.
5. Page and table toolbars are the normal home for `dgem-search`. A **global** search in the header is optional: add it only when the app has real global search, and leave it out of a new app until then (see `16-navigation.md`).

### Form Layout Rules

1. **Labels above inputs** (not inline), `4px` gap between label and input.
2. **Form field spacing**: `16px` vertical margin between form groups.
3. **Error text**: Red (`#E30021`), 12px, `4px` below the input.
4. **Form action bar**: Flex, `justify-content: flex-end`, `gap: 24px`, `margin-top: 40px`.
5. **Required fields**: Mark with asterisk in the label, never rely on color alone.
6. **Input widths**: Should fill their container. Use grid for multi-column forms.

### Date Pickers

Date pickers use the `dgem-input` base styling with a custom calendar dropdown overlay.

**Two modes:**

| Mode | Use Case | Properties |
|------|----------|------------|
| **Standard** (default) | Form fields inside pages/wizards | Full-width, 40px height, label above |
| **Compact** | Inline filters (table toolbars, dashboards) | Auto width, `min-width: 145px`, 32px height, smaller text, reduced padding |

**Compact mode classes:**
```
!w-auto !min-w-[145px] !h-8 !px-2 !py-1 !text-small gap-2
```

**Calendar dropdown:**
- Uses `dgem-datepicker-dropdown` class
- Shadow & border consistent with selector dropdowns (see [`13-tags-chips-status.md`](13-tags-chips-status.md))
- `z-index: 2` (sticky elements layer)
- **Alignment:** Use `dropdownAlign="left"` (default) for most placements. Use `dropdownAlign="right"` when the picker is near the right edge of the viewport to prevent overflow.

**Date range filter pattern** (toolbars):
- Place **From** and **To** compact date pickers side by side, separated by an en-dash (`–`)
- A **"Filter range"** button (outlined, standard height) appears when both dates are selected, confirms the filter
- A **Clear (×)** button (outlined, icon-only) appears when a filter is actively applied, clears both dates
- Both action buttons animate in/out with `transition-all duration-200 ease-in-out overflow-hidden` using `max-w` + `opacity`
- Place action buttons to the **left** of the date pickers so date inputs remain stable

> **Rule:** Never use native `<input type="date">` – always use the AGEM custom DatePicker component for visual consistency.

**Date range picker** (reports, cost explorers):

Use it when the range is the main filter of the page. The two From/To pickers above stay the choice for a secondary toolbar filter.

| Class | Role |
|---|---|
| `dgem-daterange-control` | The closed control: a previous-period icon button, the trigger, a next-period icon button. |
| `dgem-daterange-trigger` | Compact 32px field sized to its label, calendar icon first. Shows a ring while the panel is open (`aria-expanded="true"`). |
| `dgem-daterange-trigger-preset` / `-dates` | The preset name (medium weight) and the dates. Behind a preset name the dates turn muted. |
| `dgem-daterange` | Panel body: presets on the left, months on the right. Place it inside `dgem-popover`. |
| `dgem-daterange-presets` / `dgem-daterange-preset` | Pill list of named ranges (This month, Last 30 days). `--active` marks the preset that matches the range. |
| `dgem-daterange-months` / `dgem-daterange-month` | Two month grids side by side. Each grid reuses the `dgem-datepicker-*` header, weekday and day classes. |
| `dgem-datepicker-day-range-start` / `-range-end` | The two ends, same fill as the selected day. |
| `dgem-datepicker-day-in-range` | Days between the ends: a primary tint, text at full contrast. |
| `dgem-daterange-footer` | The chosen range in words, and the Apply button. |

- The trigger label is short: `1 - 29 Sept 2026` in one month, `31 Aug - 29 Sept 2026` across two, full dates across years.
- The previous and next buttons step the range by its own length, or by a calendar month when the range is a whole month. Next is disabled when it would pass today.
- The first click sets the start, the second sets the end. A second click before the start swaps the two.
- Below 768px the presets wrap into a row and the months stack.

### Multi-Step Wizard Forms

Use the `dgem-progress-step` components (see [`19-progress.md`](19-progress.md)) as the stepper header.

**Structure:**
1. Page heading (`text-h1`)
2. Stepper row with step circles + labels
3. Step content area (`margin-top: 32px`)
4. Footer bar with navigation buttons

**Navigation rules:**
- **Cancel** button (left, `variant="outlined"`) always visible, navigates to list page
- **Back** button (left, `variant="outlined"`) visible from step 2 onwards
- **Next** button (right, primary) validates current step fields before advancing
- **Submit** button (right, primary) replaces Next on the final review step
- Clicking a completed step circle navigates back to that step

**Pre-filled / read-only fields:**
When form fields are derived from the current user context (e.g. requestor name, email), pre-fill them via `useEffect` + `setValue` on mount and render with `readOnly disabled` attributes.

**Step indexing:** Both the Stepper component and parent page should use 0-based step indices.
