## Progress Indicators

### Progress Bar

```html
<div class="dgem-progress-bar" style="width: 200px">
  <div class="dgem-progress-bar-fill" style="width: 60%"></div>
</div>
```

Height: `4px`, full-width track with filled portion.

### Progress Steps

```html
<!-- The complete state renders a Lucide Check icon, never a text glyph -->
<div class="dgem-progress-step dgem-progress-step-complete"><Check size={14} /></div>
<div class="dgem-progress-step dgem-progress-step-active">2</div>
<div class="dgem-progress-step dgem-progress-step-pending">3</div>
```

Step icons: `32×32px` circles, numbered or with Lucide check/error/warning icons.

| Step State | Background | Text |
|------------|-----------|------|
| Complete | `--color-green-700` | White (check icon) |
| Active | `--dgem-blue` | White (number) |
| Error | `--color-red` | White |
| Warning | `--color-yellow` | Dark Blue |
| Pending | `--grey-200` | `--grey-700` |
| Disabled | `--grey-100` | `--grey-300` |

## Loader

`.dgem-spinner` is the wait before content exists. It is a ring with the top
quarter cut out, turning once every 0.7s: the gap is what reads as motion, so
never close it. The ring takes `--color-primary`, which is AGEM blue on a light
page and light blue on a dark one.

```html
<!-- 48px, the page has nothing on it yet -->
<span class="dgem-spinner" role="status" aria-label="Loading"></span>

<!-- 16px inside a button, taking the button's ink -->
<span class="dgem-spinner dgem-spinner--sm dgem-spinner--current"></span>
```

| Class | Size | Use |
|---|---|---|
| `.dgem-spinner` | 48px | Default. A screen or a panel with nothing in it yet |
| `.dgem-spinner--sm` | 16px | Inside a button, or next to a line of text |
| `.dgem-spinner--md` | 24px | A card or a row that is still filling |
| `.dgem-spinner--lg` | 48px | The default, written out |
| `.dgem-spinner--current` | – | Ring takes `currentcolor` instead of the primary |

The block around it is `.dgem-loading`: centred spinner, one optional line of
copy in `.dgem-loading-text`.

```html
<div class="dgem-loading dgem-loading--page">
  <span class="dgem-spinner" role="status" aria-label="Loading"></span>
  <p class="dgem-loading-text">Loading your sessions</p>
</div>
```

| Class | Use |
|---|---|
| `.dgem-loading` | The block: centred column, spinner over copy |
| `.dgem-loading--page` | Holds 60vh so the shell does not collapse while the page is empty |
| `.dgem-loading--inline` | Inside a card or panel whose frame is already drawn |
| `.dgem-loading-text` | One line saying what is loading |

Rules:

- Use a skeleton, not a spinner, when the shape of what is coming is known: a
  table that will fill with rows, a card grid, a detail page. A spinner is for
  a wait whose result has no shape yet.
- One spinner per wait. Two spinners on one screen means two independent waits.
- Always carry `role="status"` and a label. A bare spinning `<span>` announces
  nothing.
- Under `prefers-reduced-motion` the ring keeps turning, slowly. It is the only
  signal that work is happening, so stopping it would say the opposite.

## Step Rail

`.dgem-steprail` is the other shape a journey takes: a horizontal rail where
every stage is an icon pill with a count of what it holds, chevrons between
them. Use it when a session has many stages and the user may open any of them.
Use `.dgem-progress-step` instead for a linear wizard that goes one way.

```html
<nav class="dgem-steprail">
  <button class="dgem-steprail-item dgem-steprail-item--done">
    <svg><!-- icon --></svg>
    <span class="dgem-steprail-label">Stakeholders</span>
    <span class="dgem-steprail-count">5</span>
  </button>
  <svg class="dgem-steprail-sep"><!-- chevron --></svg>
  <button class="dgem-steprail-item dgem-steprail-item--active">…</button>
</nav>
```

| Class | Part |
|---|---|
| `.dgem-steprail` | The rail. Put it in a horizontally scrolling wrapper, never wrap it |
| `.dgem-steprail-item` | One stage. `--active` is the filled pill, `--done` marks a finished stage that holds content |
| `.dgem-steprail-label` | Collapsed to nothing, expands on hover, focus, or when active |
| `.dgem-steprail-count` | What the stage holds. Hide it at zero |
| `.dgem-steprail-sep` | The chevron between two stages |

Rules:

- The active pill inverts (`--color-foreground` on `--color-background`), the
  same flip a filled button makes in dark mode. It is the one solid thing on the
  rail.
- A rail scrolls sideways. A wrapped rail stops reading as one journey.
- Give every item a `title` and `aria-current="step"` on the active one: the
  label is hidden most of the time.
