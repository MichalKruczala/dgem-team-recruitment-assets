---
applyTo: "**/{[Mm]arkdown,[Mm]ermaid,[Dd]iagram,[Dd]oc[Vv]iewer,[Pp]rose}*.{vue,tsx,jsx,svelte,html,css,scss}"
---

# AGEM Markdown and Mermaid

When rendering Markdown or a Mermaid diagram, read
`docs/design-system/28-markdown-mermaid.md`.

## Quick rules

- Wrap rendered Markdown in `.dgem-prose`. Do not style headings, lists, tables,
  code, or quotes element by element: the class already does it from tokens.
- Add `dgem-prose--compact` for model output inside a card, a chat bubble, or a
  timeline row. A model picks heading levels at random, so the document scale
  turns one answer into a ransom note.
- Wide table: put it in `.dgem-prose-table`. Heading deep link:
  `.dgem-prose-anchor`. Live snippet canvas: `.dgem-doc-preview`.
- Wrap a rendered Mermaid SVG in `.dgem-mermaid`, inside a `.dgem-mermaid-frame`
  panel. Never leave the mermaid palette as rendered: it is frozen at render
  time and a light diagram stays a white slab on a navy page.
- Floating zoom, fit, and full-screen controls over a diagram carry
  `dgem-mermaid-control` alongside `dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost`.
- Initialize mermaid with `startOnLoad: false` and `securityLevel: "strict"`, and
  only render Markdown the app controls.
- Diagram colour coding for a domain (status, stream, category) belongs in the
  app, layered on the baseline by shape id, and uses brand tokens:
  `.dgem-mermaid rect[id*="-backend"] { fill: var(--dgem-blue) !important; }`.
- `!important` is allowed in this module only. Anywhere else it is a smell.
