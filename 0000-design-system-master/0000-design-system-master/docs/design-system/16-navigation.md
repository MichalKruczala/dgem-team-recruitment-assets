## Navigation & Sidebar

### Top Navigation Bar (Header)

The header is a sticky bar at the top of every page. Use the `.app-header` CSS class.

| Property | Value |
|----------|-------|
| Height | `64px` (`4rem`, `h-16`) |
| Position | `sticky top-0 z-40` |
| Background | White (`#FFFFFF`) in light mode, `hsl(227 47% 15%)` in dark mode |
| Border bottom | `1px solid var(--color-border)` |
| Padding | `0 24px` |
| Layout | `flex items-center justify-between` |

**Left section** (flex, gap `16px`):
- AGEM logo (`height: 32px`, from `@dgem/design-system/assets/logos/logo-agem.svg`)
- **Vertical separator** – `height: 24px`, `width: 1px`, `background: #E5E5E5` (light) / `var(--border)` (dark)
- App title – `font-weight: 500`, `font-size: 14px`
- **Vertical separator** – same style as above
- Navigation links – see **17.1.1 Top Menu Link Behavior** below

> The app title sits **between two separators** – one after the logo, one before the nav links.

#### Top Menu Link Behavior

Every top-menu navigation item uses the `.dgem-nav-link` CSS class, which renders a **1 px underline** via a `background` gradient (`linear-gradient`) positioned at the bottom of the text. The underline is **not** a `text-decoration` – it is a `background-size` / `background-position` trick that enables smooth keyframe animation.

**Three visual states:**

| State | Underline | Animation |
|-------|-----------|-----------|
| **Active** (current page) | Visible – solid 1 px line under text | None (static underline) |
| **Inactive** (other pages) | Hidden | On hover: underline sweeps in via `text-underline` keyframe |
| **Hover** (inactive link) | Sweeps out right, returns from left, then stays | `text-underline` – 0.6 s, runs once, `forwards` |

**How it works technically:**

- `.dgem-nav-link` defines `background: linear-gradient(…) no-repeat 0 100% / 100% 1px` – a full-width 1 px line at the bottom.
- **Active link**: Keep the default `background-size: 100% 1px` so the underline is always visible.
- **Inactive link**: Override with `background-size: 0 1px` to hide the underline. **Do NOT use `background: none`** – the gradient must remain defined so the `:hover` animation keyframes can manipulate `background-size`.
- On hover, the `@keyframes text-underline` animation runs the line out to the right, flips the anchor, and brings it back in from the left. `forwards` holds it there while the pointer stays, so a hovered link always ends with a line under it.
- The gradient is `currentColor`, so the line is the link's own colour. Pinning it to a token paints the wrong colour under anything recoloured by state.

**Implementation pattern** (React Router `NavLink`):

```tsx
<NavLink
  to="/page"
  className="dgem-nav-link text-sm"
  style={({ isActive }) =>
    isActive ? undefined : { backgroundSize: "0 1px" }
  }
>
  Page Title
</NavLink>
```

> Use `style` (inline) for the active/inactive toggle – not a class override – because adding `!bg-none` or `background: none` via Tailwind removes the gradient entirely and breaks the hover animation.

> For routes like `/requests` that should only match exactly (not sub-paths), add `end` prop: `<NavLink to="/requests" end …>`.

**Right section** (flex, gap `12px`, **always pushed to the right edge** via `justify-content: space-between` on the header):

Items appear in this exact order, left to right:

1. **Optional utility controls** – global search (`dgem-search`), notifications bell, help, collaboration bar, quick actions, page-specific buttons
2. **Theme switch**: icon-only ghost button (`dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost`) directly before the avatar. Icon: `<Moon size={16} />` in light mode, `<Sun size={16} />` in dark mode. **The switch is always present**; unlike search and the bell it is not opt-in. See `22-dark-theme.md` for the persistence contract.
3. **Logout button** – `padding: 8px`, `border-radius: 50%`, hover `background: var(--muted)`, transition `150ms`. Icon: `<LogOut size={16} />`
4. **User initials avatar** – `24×24px` circle, `border: 1px solid` with `50%` opacity foreground, **no background fill**. Initials text: `font-size: 9px`, `line-height: 1`, `uppercase`, `user-select: none`. Add `padding-top: 1px` (`pt-px`) to optically center the initials vertically within the circle.

> **No separator** in the right section. The separator between left and right is achieved by `justify-content: space-between` on `.app-header`.

**Initials logic**: Derive from the user's real name – first character of first name + first character of last name, uppercased. Never show a generic placeholder like "U" when the user's name is available.

```
// Example: derive initials from a full name string
const parts = user.name.split(" ");
const initials = parts.length >= 2
  ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  : parts[0]?.[0]?.toUpperCase() || "?";
```

> **Do NOT** show the user's name as text in the header. Only the initials avatar is displayed.

#### Global Search and Notifications Are Opt-In

The global search field and the notifications bell are **placeholders in the reference
implementations**, not required header furniture. Render them only when the application has
the feature behind them: a search that queries real data, a bell that lists real
notifications.

| The app has… | Header right section |
|--------------|----------------------|
| Global search and notifications | search → bell → theme switch → logout → avatar |
| Only one of them | that control → theme switch → logout → avatar |
| Neither | theme switch → logout → avatar |

The theme switch is exempt from the opt-in rule: it always has a feature behind it
because every token-compliant AGEM app supports both themes.

> **Rule:** Never ship a search box that searches nothing or a bell that can never have a
> notification. In a new app, start with the logout button and the avatar, then add a
> utility control the moment its feature exists. A per-page or per-table search field is a
> different control and belongs in that page's toolbar (see `12-forms.md`), not in the header.

```html
<!-- Header structure -->
<header class="app-header">
  <!-- Left: logo | title | nav -->
  <div style="display: flex; align-items: center; gap: 16px;">
    <img src="logo-agem.svg" alt="AGEM" style="height: 32px;" />
    <div style="height: 24px; width: 1px; background: #E5E5E5;"></div>
    <h1 style="font-weight: 500; font-size: 14px;">App Title</h1>
    <div style="height: 24px; width: 1px; background: #E5E5E5;"></div>
    <a href="/" class="dgem-nav-link text-sm">Home</a>
    <a href="/section" class="dgem-nav-link text-sm">Section</a>
  </div>
  <!-- Right: logout → initials avatar -->
  <div style="display: flex; align-items: center; gap: 12px;">
    <button aria-label="Log out" style="padding: 8px; border-radius: 50%;">
      <LogOut size={16} />
    </button>
    <div style="width: 24px; height: 24px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; font-size: 9px; text-transform: uppercase;">
      SM
    </div>
  </div>
</header>
```

For the main AGEM platform, the header includes module navigation links (Core, Exchange, Score, etc.) with their colored icons. Active module gets highlighted text.

#### Navigation Placement Rules

**Primary (top-level) navigation always lives in the header.** All AGEM applications place their main menu links in the `.app-header`, using `.dgem-nav-link` items with the animated underline. This is the standard pattern for every AGEM module – Studio Manager, LLM Gateway, and any future app.

**The sidebar is optional.** Only add a sidebar when the application has **secondary or hierarchical navigation** (e.g., a tree menu, filter panel, or sub-section drill-down within a primary page). If the app's entire navigation is flat (a handful of top-level pages), **do not render a sidebar** – the header nav links are sufficient.

| App complexity | Navigation pattern |
|----------------|-------------------|
| Flat (≤ 8 top-level pages) | Header nav links only, no sidebar |
| Hierarchical (sub-pages, tree menus) | Header nav links **+** sidebar for the active section |
| Content-heavy (filters, secondary lists) | Header nav links **+** sidebar as a filter/list panel |

> **Rule:** Never duplicate the same links in both the header and the sidebar. The header owns top-level navigation; the sidebar owns everything below that.

### Scope Switch

An app whose data is partitioned into tenants (Instances in the LLM Gateway,
Workspaces in Synthetic Data) names the active partition in the header, on the
right, before the avatar. `.dgem-scope-switch` is the trigger; `.dgem-scope-menu`
is the panel it opens.

| Class | Applies to |
|---|---|
| `.dgem-scope-switch` | the pill trigger |
| `.dgem-scope-switch--open` | trigger while the panel is open |
| `.dgem-scope-switch-name` | the active scope name (truncates) |
| `.dgem-scope-switch-caret` | the chevron |
| `.dgem-scope-menu` | the panel |
| `.dgem-scope-menu-caption` | the line above the list ("Work in") |
| `.dgem-scope-menu-list` | the option list |
| `.dgem-scope-menu-item` | one option |
| `.dgem-scope-menu-item--active` | the selected option |
| `.dgem-scope-menu-name` | the option name |
| `.dgem-scope-menu-hint` | the secondary line (role, region) |
| `.dgem-scope-menu-note` | the line shown when there is only one scope |

Breadcrumb crumbs come in three kinds, and the class says which: `.dgem-breadcrumb-link`
is a destination (pointer, the shared sweep on hover), `.dgem-breadcrumb-current` is the
page you are on, and `.dgem-breadcrumb-text` is a grouping label that goes nowhere. Never
put the link class on a `<span>`: it promises a hover and a pointer the crumb cannot keep.

Three rules carry the design:

**The trigger is outlined with `--color-border-strong`, not `--color-border`.**
The decorative border is `#ECECEC`, which is 1.07:1 against the page background
and fails WCAG 1.4.11. The border is the only thing that marks where this control
is, so it takes the strong token (3.13:1), exactly like an input or a select.

**There is no "all scopes" option.** A cumulative view mixes records from scopes
the caller may not belong to, and leaves every downstream action ambiguous about
where it lands. One scope is active at a time, always. An app that genuinely needs
a cross-scope report puts it on an admin page that says so.

**The panel is portalled and fixed-positioned,** like the select and the popover,
so a header with `overflow: hidden` cannot clip it.

**One scope still gets the control.** When the caller holds a single scope the
trigger stays, because naming where you are is the control's first job, and the
panel says why there is nothing to pick (`.dgem-scope-menu-note`) instead of
listing one row that does nothing when clicked. Drop the whole control only when
there are no scopes at all.

```html
<button class="dgem-scope-switch" aria-haspopup="listbox" aria-expanded="false">
  <span class="dgem-scope-switch-name">Acme Manufacturing</span>
  <ChevronDown class="dgem-scope-switch-caret" size="14" />
</button>
```

### Sidebar

| Property | Value |
|----------|-------|
| Width | `306px` (fixed), collapsible to `14px` |
| Background | `#FAFAFA` |
| Border right | `1px solid var(--color-border)` |
| Inner padding | `8px 24px 24px` |
| Toggle button | `24×24px`, positioned at `right: -12px` |
| Collapse transition | `width 500ms ease` |

### Sidebar Links

```html
<a class="dgem-sidebar-link">
  <i class="icon-folder"></i> Item Label
</a>
<a class="dgem-sidebar-link dgem-sidebar-link-active">
  Active Item
</a>
```

| Property | Value |
|----------|-------|
| Font size | 14px |
| Padding | `8px 16px` |
| Hover | `background: var(--color-muted)` |
| Active | `background: var(--color-muted)`, `font-weight: 500`, primary color text |

### Tree Menu (Sidebar)

Used in Core/Exchange sidebars for hierarchical navigation:
- Levels 0-5 with increasing indentation (20px per level)
- Caret indicator (expand/collapse)
- Checkbox (optional, for multiselect trees)
- Trail lines connecting parent-child nodes

**Every item in the tree carries an icon.** A folder takes the open or closed
folder glyph, and a leaf takes one that says what the page is. This is not
decoration: the tree is the only navigation in a section, its labels are short
and often similar, and the icon is what a reader scans on the way back to a
page they have already visited. A row without one reads as a different kind of
thing from the rows around it, so a tree where some items have an icon and some
do not is worse than one with none at all.

Pick the icon for what the destination holds, not for its position: two leaves
under one folder should not share a glyph unless they really are the same kind
of page. `file-text` is the fallback a renderer uses when an author forgot, not
a choice.

### Sidebar Section Label

When a sidebar sits above a tree menu (e.g. "Manage", "Library", "Admin"), its label is a
navigation label: Title Case, same as the header nav and the tree items below it. Never
uppercase or letter-spaced, even though it reads as a small caption above the tree.

### Breadcrumb

Where the page sits, not how the user got here. **It belongs in the footer bar,
not on the page**: Core and Exchange both put the trail on the left of the
bottom bar with the Capgemini mark on the right, so a page never spends
vertical space telling the user where they already are.

**The trail starts with the app.** The first crumb is the AGEM mark (the
symbol, no logotype: `logo-agem-mark.svg`, `logo-agem-mark-white.svg` in dark
mode) followed by the app name, and it links to the app's home page:
`[mark] Review Tools > 7 Planes Review > Reviews`. It is the `dgem-breadcrumb-root`
item; the mark is `dgem-breadcrumb-mark` (16px high) and the name is a
`dgem-breadcrumb-link`, so the hover sweep runs under the name, never the mark.
The root never collapses and never truncates.

**On the home page the root is the whole trail.** It is the current page, so
it is text rather than a link, with `aria-current="page"`. Nothing else is
printed: the page name of the home page is the app name, and a second crumb
repeating it would be a label, not a path.

```html
<li class="dgem-breadcrumb-item">
  <a class="dgem-breadcrumb-root" href="/">
    <img class="dgem-breadcrumb-mark" src="logo-agem-mark.svg" alt="" />
    <span class="dgem-breadcrumb-link">Review Tools</span>
  </a>
  <span class="dgem-breadcrumb-sep"><ChevronRight size={12} /></span>
</li>
```

The mark's `alt` is empty: the app name next to it already says what it is.

Render it as an `<ol>` inside a `<nav aria-label="Breadcrumb">`; the last crumb
is the current page, so it is text rather than a link and carries
`aria-current="page"`. Only the last one does: a middle crumb with nowhere to
go is a grouping label, and two elements claiming to be the current page is a
screen reader bug.

```html
<nav aria-label="Breadcrumb">
  <ol class="dgem-breadcrumb">
    <li class="dgem-breadcrumb-item">
      <a class="dgem-breadcrumb-link" href="/projects">Projects</a>
      <span class="dgem-breadcrumb-sep"><ChevronRight size={12} /></span>
    </li>
    <li class="dgem-breadcrumb-item">
      <span class="dgem-breadcrumb-current" aria-current="page">Atlas Migration</span>
    </li>
  </ol>
</nav>
```

Past four levels the middle collapses into a `dgem-breadcrumb-ellipsis` button.
Keep the first crumb and the last two: the root and where you are are what
people navigate by. Every crumb truncates with an ellipsis rather than wrapping,
so the trail stays one line.

A breadcrumb is not a substitute for a back button and not a place for actions.
An empty trail renders nothing at all, not an empty `<nav>`: a landmark labelled
"Breadcrumb" with no items inside is something a screen reader announces and
then has nothing to say about.

### Tabs

Sections of one page, switched in place. Use tabs when the content is peer-level
and the URL does not have to change; use the header nav when it does.

```html
<div class="dgem-tabs" role="tablist">
  <button class="dgem-tab dgem-tab--active" role="tab" aria-selected="true">
    Overview
  </button>
  <button class="dgem-tab" role="tab" aria-selected="false">
    Activity <span class="dgem-tab-count">12</span>
  </button>
</div>
```

| Property | Value |
|----------|-------|
| Rail | `1px solid var(--color-border)` on the row |
| Tab padding | `8px 0`, `24px` gap between tabs |
| Resting | 14px on `var(--color-muted-foreground)` |
| Active | 14px Medium on `var(--color-foreground)`, 2px underline |
| Count | `dgem-tab-count`, muted pill that inverts on the active tab |

The underline is the rail, so a tab row needs no card around it. Arrow keys move
between tabs and the panel gets `role="tabpanel"` with `aria-labelledby`.

Seven tabs is the practical ceiling. Past that the row scrolls, and a scrolling
tab row hides its own content.

### Footer

The footer is a minimal brand bar **always visible** at the bottom of the viewport. Because the app shell uses `h-screen` + `overflow-hidden` (see [`04-spacing-layout.md`](04-spacing-layout.md)), the footer never scrolls out of view – only the `<main>` content area scrolls.

| Property | Value |
|----------|-------|
| Height | `64px` (`h-16`) |
| Padding | `0 16px` (`px-4`) |
| Background | White (light), `var(--card)` (dark) |
| Border top | `1px solid var(--color-border)` |
| Layout | `flex items-center`, breadcrumb left, Capgemini mark right |

The bar holds the breadcrumb, not the page. An app that also needs a persistent
action (a feedback button is the usual one) puts it between the trail and the
mark.
| Flex shrink | `shrink-0` – prevents collapse when content is tall |
| Capgemini logo | `max-w-[24px]`, right-aligned (`ml-auto`) |

```html
<!-- Footer structure (always visible, never scrolls) -->
<footer class="h-16 border-t border-grey-200 bg-white flex items-center px-4 shrink-0">
  <img src="logo-cap-small.svg" alt="Capgemini" class="ml-auto max-w-[24px] h-auto" />
</footer>
```

The footer may be conditionally shown (e.g. hidden on the root/home page). It may also include additional nav links and upward-opening dropdowns (`min-width: 300px`, `border-radius: 8px`).
