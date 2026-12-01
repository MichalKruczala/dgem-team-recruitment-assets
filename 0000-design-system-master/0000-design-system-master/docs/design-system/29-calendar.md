## Calendar and scheduler

The vocabulary for a time grid (a week scheduler, a day planner, a booking
picker), for a month view, and for the events drawn on both. These classes
paint; the app positions. The reference React composition is the UI skeleton's
`Scheduler` and `Calendar`.

### Tones

Every event reads one custom property, `--dgem-event-tone`. A tone modifier sets
it and the base class derives the fill, the accent bar, and the label from it:

```html
<a class="dgem-event dgem-event--green">
  <span class="dgem-event-title">BNK-2026-0114</span>
  <span class="dgem-event-meta">Anna Nowak</span>
</a>
```

| Modifier | Token | Use |
|---|---|---|
| `--primary` | `--color-primary` | The default. A booking, a scheduled item |
| `--accent` | `--color-accent` | Something highlighted, not something wrong |
| `--green` | `--color-green` | Approved, confirmed, done |
| `--yellow` | `--color-yellow` | Waiting on someone, pending |
| `--red` | `--color-red` | A conflict, a cancellation. Errors only |
| `--brown` | `--color-brown` | A category that is none of the above |
| `--grey` | `--color-muted-foreground` | Dropped, archived, out of scope |
| `--muted` | none | An event the viewer may not read: time and shape only |

A tone is meaning, not decoration. Map a domain status to a tone once, in the
app, and never pick a colour at the call site.

**Tints mix the tone into `--color-background`, never into white.** Mixing into
white is the bug this module exists to prevent: it produces a pale chip that
stays pale on a dark page, with unreadable text on top of it.

```css
/* Wrong: frozen light chip, unreadable in dark mode */
background: color-mix(in srgb, var(--color-green) 15%, white);
/* Right: the class already does this */
background: color-mix(in srgb, var(--dgem-event-tone) 16%, var(--color-background));
```

### Event variants

| Class | Meaning |
|---|---|
| `.dgem-event` | The block itself. Add `.dgem-event-title` and `.dgem-event-meta` inside |
| `.dgem-event--buffer` | Setup or teardown: a dashed band, never a solid fill |
| `.dgem-event--striped` | A period that cannot be booked |
| `.dgem-event--outline` | Informational: be aware, booking is still allowed |
| `.dgem-event--selected` | The one the user picked, or a search hit |
| `.dgem-event--interactive` | Hover response on a block that is not a link |

An `<a class="dgem-event">` gets the hover response for free.

### The grid

| Class | Part |
|---|---|
| `.dgem-cal` | The grid frame: gutter plus day columns |
| `.dgem-cal-gutter` / `.dgem-cal-time` | Hour labels down the left |
| `.dgem-cal-col` | One day column. `--today` tints it, `--selectable` sets the crosshair |
| `.dgem-cal-line` | An hour rule. `--half` is the fainter half-hour rule |
| `.dgem-cal-offhours` | Hours outside the bookable window |
| `.dgem-cal-now` | The current time. It uses the accent: red is for errors |
| `.dgem-cal-draft` | The slot a user is dragging out, with `--invalid` for a conflict |
| `.dgem-cal-draft-buffer` | The veil around a draft, not a second event |

### Month view

| Class | Part |
|---|---|
| `.dgem-cal-day` | A day cell. `--outside` mutes a day from another month |
| `.dgem-cal-daynum` | The date. `--today` fills it with the primary colour |
| `.dgem-cal-pill` | An event in a day cell. Takes the same tone modifiers |

Rules:

- Position with the app's own styles (absolute offsets from minutes). Do not put
  geometry in the design system: an hour is a different number of pixels in a
  day planner and in a month strip.
- Depth order on the grid: the frame is `--color-card`, a cluster or off-hours
  band is `--color-muted`, an event is `--color-background`. Keep it.
- Never give an event a hardcoded hex, and never tint it against white.
