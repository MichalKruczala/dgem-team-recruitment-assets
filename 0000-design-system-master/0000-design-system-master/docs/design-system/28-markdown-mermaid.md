## Markdown and Mermaid

Two classes for rendered content: `.dgem-prose` paints a block of Markdown that
an app has already turned into HTML, and `.dgem-mermaid` repaints a Mermaid SVG
from the AGEM tokens. Both are visual only. Turning Markdown into HTML, running
`mermaid.render`, and the pan and zoom viewport are the consuming app's job (see
the UI skeleton for the React implementation).

### `.dgem-prose`

Wrap the rendered Markdown in `.dgem-prose` and stop styling elements one by
one. Every heading, list, table, quote, and code block is already tokenized, so
the same document reads correctly in light and dark.

```html
<article class="dgem-prose">
  <h1>System Catalog</h1>
  <p>Every integration the platform knows about.</p>
</article>
```

Two densities:

| Class | Use |
|---|---|
| `.dgem-prose` | A document: page rules under `h1` and `h2`, roomy margins |
| `.dgem-prose .dgem-prose--compact` | A block inside a card, a chat bubble, a timeline row |

Use the compact variant for anything a model wrote. An agent picks heading
levels at random mid-answer, so the document scale turns one reply into a ransom
note. Compact flattens the scale to two steps and drops the rules.

The scale, all from tokens:

| Element | Treatment |
|---|---|
| `h1` | 28px medium, 2px bottom rule |
| `h2` | 22px medium, 1px bottom rule |
| `h3` / `h4` | 18px / 16px medium |
| `h5` / `h6` | 14px medium |
| `p`, `li` | 14px, line-height 1.7 (1.6 compact) |
| `code` | Mono chip on `--color-card` with a `--color-border` hairline |
| `pre` | 13px mono block, card surface, 8px radius |
| `blockquote` | 4px `--color-accent` left rule, muted italic |
| `table` | `--color-muted` head, even rows on `--color-card` |
| `a` | `--color-primary`, no rest underline, the `.dgem-nav-link` sweep held while hovered or focused |

Helpers:

- `.dgem-prose-table` is the scroll container for a wide table. Put the `<table>`
  inside it so the page never scrolls sideways.
- `.dgem-prose-anchor` is the heading deep-link affordance: it stays invisible
  until the heading is hovered or the link is focused.
- `.dgem-doc-preview` is the canvas for a documentation block that renders a
  live snippet of AGEM markup. It sits on `--color-background`, never a
  hardcoded white, so the preview flips with the theme.

### `.dgem-mermaid`

Mermaid paints its own palette into the SVG at render time. That output is
frozen: a diagram rendered in light mode stays a white slab on a navy page after
the theme flips. `.dgem-mermaid` repaints it from the tokens, so one rendered SVG
serves both themes with no re-render.

```html
<div class="dgem-mermaid-frame">
  <div class="dgem-mermaid"><!-- svg from mermaid.render --></div>
</div>
```

Surfaces, in order of depth:

| Part | Token |
|---|---|
| Frame around the diagram | `--color-card` |
| Cluster or section band | `--color-muted` |
| Node, actor, entity, note | `--color-background` |
| Border of every shape | `--color-border` |
| Edges, arrowheads, lifelines | `--color-muted-foreground` |
| All text | `--color-foreground` |
| Gantt task / active task | `--color-primary` / `--color-accent` |

`.dgem-mermaid-control` is the floating button treatment for a zoom, fit, or
full-screen control sitting over a diagram: the surface shows through at 80%
with a blur, so the diagram is never fully hidden behind the buttons. Combine it
with `dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost`.

Rules:

- Every declaration in this module is `!important`, deliberately. Mermaid writes
  its colours into a `<style>` block inside the SVG **and** into inline `style`
  attributes, and a stylesheet only beats an inline declaration when it is
  marked important. Do not copy this pattern anywhere else in the system.
- **Cover every level of a label, not just the one you can see.** Mermaid 11
  nests an edge label as `g.edgeLabel > foreignObject > div.labelBkg >
  span.edgeLabel > p` and bakes a literal `background-color` onto both the outer
  `g.edgeLabel` and that innermost `p`. Miss a level and the chip keeps the
  colour of whichever theme the diagram was rendered in, which is the one part
  of a diagram that survives a theme flip wearing the wrong paint. After a
  mermaid upgrade, flip the theme without re-rendering and check that nothing
  still shows a baked literal.
- Initialize mermaid with `startOnLoad: false` and `securityLevel: "strict"`.
  Only render Markdown you control; a diagram is executable content.
- Diagram-specific colour coding (a status, a delivery stream, a brand category)
  belongs in the consuming app, layered on top of this baseline by shape id:

  ```css
  .dgem-mermaid rect[id*="-backend"] { fill: var(--dgem-blue) !important; }
  ```

- Keep the diagram on the page surface. Never give a Mermaid frame the
  `.gradient-bg` treatment.
