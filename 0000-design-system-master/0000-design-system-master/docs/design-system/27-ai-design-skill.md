# AI Design Skill

This page documents the `dgem-design` skill and its commands: the agent tooling that
ships in this repository so AI coding assistants design AGEM interfaces against the
tokens and brand rules. It is for engineers who work on AGEM apps with an AI harness
(VS Code Copilot, Claude Code, Cursor, Codex, and similar), and for maintainers who
extend the skill.

## What it is

The skill packages the AGEM design discipline into a form an agent loads on demand. It is
built on the open-source Impeccable design skill and tuned to the AGEM design system. An
agent that picks up a design task reads the skill, follows the AGEM rules, and checks its
work against them before it ships code.

The skill enforces the ten AGEM non-negotiables on every UI change:

1. Never hardcode hex colors. Use `var(--color-*)` aliases or Tailwind utilities
   (`bg-primary`, `text-foreground`).
2. All custom CSS classes use the `dgem-` prefix.
3. All buttons are pill-shaped. Icon-only buttons use `dgem-btn--icon` and render as
   circles.
4. Icons come from Lucide React (`lucide-react`). No icon fonts, Heroicons, Font Awesome,
   or Material Icons.
5. The font is Ubuntu (300, 400, 500, 700). Body text is 14px Regular, never below 12px.
6. Spacing is base-4 (4, 8, 12, 16, 24, 32, 40, 64). No odd pixel values.
7. The page background is the AGEM gradient (`.gradient-bg`) over the warm grey base
   `#F3F4F5`, on every page including login. Never plain white.
8. Never reduce text opacity. Use semantic tokens at full strength.
9. Red is for errors only, blue for interactive only, turquoise for accent only.
10. Dark mode is driven by `class="dark"` on an ancestor. Every change must survive it.

See [26-do-dont.md](26-do-dont.md) for the full do and don't matrix.

## Where it lives

```
.github/
├── skills/
│   └── dgem-design/
│       ├── SKILL.md                     # the skill: rules, craft guidance, bans, command menu
│       └── reference/
│           ├── product-surfaces.md      # layout archetypes for the four product surfaces
│           └── anti-slop.md             # "an AI made this" tells with the AGEM fix
└── prompts/
    ├── dgem-craft.prompt.md
    ├── dgem-audit.prompt.md
    ├── dgem-critique.prompt.md
    ├── dgem-polish.prompt.md
    ├── dgem-typeset.prompt.md
    ├── dgem-layout.prompt.md
    ├── dgem-distill.prompt.md
    ├── dgem-harden.prompt.md
    ├── dgem-clarify.prompt.md
    └── dgem-adapt.prompt.md
```

[`AGENTS.md`](../../AGENTS.md) and [`.github/copilot-instructions.md`](../../.github/copilot-instructions.md)
both point to the skill, so an agent that reads the repository guides finds it.

## How an agent uses it

1. The agent recognizes a design task from the skill description and loads
   [`SKILL.md`](../../.github/skills/dgem-design/SKILL.md).
2. It reads the canonical guides first: `AGENTS.md`, then the topic files it needs from
   this `docs/design-system/` folder.
3. It identifies the surface and loads
   [`reference/product-surfaces.md`](../../.github/skills/dgem-design/reference/product-surfaces.md)
   to match the right app archetype, density, and components.
4. It applies the AGEM non-negotiables and the craft guidance, checking work against
   [`reference/anti-slop.md`](../../.github/skills/dgem-design/reference/anti-slop.md).
5. It verifies with `npm run lint` and `npm run build`, then tests dark mode.

## Commands

Each command is a reusable prompt under `.github/prompts/`. Invoke it with its slash
command in the harness, or run the workflow inline. Everything after the command name is
the target.

| Command | Purpose |
|---|---|
| `/dgem-craft` | Shape then build a surface from scratch, grounded in an AGEM app archetype |
| `/dgem-audit` | Technical checks: accessibility, responsive behavior, token compliance, dark mode |
| `/dgem-critique` | UX and visual review: hierarchy, clarity, cognitive load |
| `/dgem-polish` | Final design-system alignment pass before shipping |
| `/dgem-typeset` | Fix Ubuntu hierarchy, weights, and sizing |
| `/dgem-layout` | Fix spacing, base-4 rhythm, and app-shell structure |
| `/dgem-distill` | Strip complexity to essence |
| `/dgem-harden` | Add error, empty, and loading states, i18n, overflow, and edge cases |
| `/dgem-clarify` | Improve UX copy, labels, and error messages |
| `/dgem-adapt` | Adjust responsive behavior across the AGEM breakpoints |

## Product surfaces

The `product-surfaces.md` reference keeps generated UI consistent across the platform. It
describes the shared shell (header at 64px, optional 306px sidebar, scrolling main at
32px padding, 64px footer, gradient background) and then gives each product surface a
layout archetype:

- An **operational dashboard** is data-dense: tables, usage and budget charts, status
  tags, and alert banners. Red marks over-budget and blocked states only.
- An **authoring and management tool** is hierarchical: header nav plus a sidebar tree,
  forms, editors, detail panels, and confirmation dialogs.
- A **collaborative session workspace** carries session stages, participant presence,
  and first-class waiting and empty states.
- A **content and search surface** holds results lists, a reading pane, and body line
  length capped at 65 to 75 characters.

## Extending the skill

- Keep the AGEM non-negotiables as overrides. Any craft rule that conflicts with a token
  or brand rule must defer to the design system.
- Add a new command as a `*.prompt.md` file under `.github/prompts/` and a row in the
  command table in `SKILL.md`.
- When token values or component APIs change, update the matching topic file in this
  folder. The skill reads these files, so the spec stays the single source of truth.
