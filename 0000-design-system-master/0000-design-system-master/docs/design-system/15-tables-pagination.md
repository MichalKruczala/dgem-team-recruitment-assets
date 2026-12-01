## Tables & Pagination

### Table Structure

```html
<table class="dgem-table">
  <thead>
    <tr>
      <th>Column</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Value</td>
    </tr>
  </tbody>
</table>
```

| Property | Value |
|----------|-------|
| Font size | 14px |
| Header font | 12px, Medium (500), `--color-muted-foreground` |
| Cell padding | `12px 16px` |
| Row border | `1px solid var(--color-border)` |
| Row hover | `background: var(--color-muted)` |

### Table Cell Types (from Figma)

- **Text**: Default, Bold, Active (link-colored), with description (two-line)
- **Checkbox**: For row selection
- **Image**: Thumbnail with text
- **Icon**: Small (16px) or Medium (24px)
- **Tag**: Inline tag in cell
- **Action**: Icon buttons (default, view, danger)
- **Search**: Inline search field in header

### Pagination

```html
<div class="dgem-pagination">
  <span class="dgem-pagination-item">←</span>
  <span class="dgem-pagination-item dgem-pagination-item-active">1</span>
  <span class="dgem-pagination-item">2</span>
  <span class="dgem-pagination-item">→</span>
</div>
```

| Property | Value |
|----------|-------|
| Item size | `36×36px` |
| Border radius | `9999px` (pill) |
| Active | `background: var(--color-primary)` (`#0058AB` light), `color: var(--color-primary-foreground)` |
| Hover | `background: var(--color-muted)` |

## Matrix

A two-axis grid where the cell colour is the reading: impact against effort,
likelihood against impact, value against risk. Build it with a plain CSS grid
and paint the cells with `.dgem-matrix-cell`.

```html
<div class="dgem-matrix grid-cols-5">
  <div class="dgem-matrix-cell dgem-matrix-cell--green dgem-matrix-cell--1"></div>
  <div class="dgem-matrix-cell dgem-matrix-cell--yellow dgem-matrix-cell--3"></div>
  <div class="dgem-matrix-cell dgem-matrix-cell--red dgem-matrix-cell--5">
    <span class="dgem-tag dgem-tag-grey">Automated invoicing</span>
  </div>
</div>
```

| Class | Part |
|---|---|
| `.dgem-matrix` | The grid. Set the column count from the app |
| `.dgem-matrix-cell` | One cell. Takes a tone and a level |
| `--green` `--yellow` `--brown` `--red` `--neutral` | The tone, the verdict the cell carries |
| `--1` … `--5` | The level, how loud the cell is (8% to 46%) |
| `--droppable` `--active` | A cell that accepts a drop, and the one under the pointer |
| `.dgem-matrix-axis` | The label strip down the side or along the top |

Rules:

- **Never tint a cell with a flat alpha** (`bg-red/15`). 15% red over a navy
  page is dark maroon, not light red, which is why an alpha-tinted matrix turns
  to mud in dark mode. The cell mixes its tone into `--color-background`, so the
  same step reads as the same step in both themes.
- Tone and level are two decisions. Tone says which verdict the cell carries,
  level says how strongly. A 5x5 grid usually walks the level up the diagonal.
- Stop at level 5. Past that the cell competes with the chips sitting on it.
- The cells are the reading, so whatever sits on them stays neutral: a
  `.dgem-tag-grey` chip, not a coloured one.

