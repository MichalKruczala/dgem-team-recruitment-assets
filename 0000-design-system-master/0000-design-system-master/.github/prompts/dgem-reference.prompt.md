---
agent: agent
description: Resource-priority contract for building AGEM UI — treat 0000-design-system as the canonical source of truth and use 0000-ui-skeleton as an optional supporting reference for how the design system is applied in practice.
---

# /dgem-reference — AGEM resource priority

Use `0000-design-system` as the primary, canonical source of truth for all styling,
tokens, classes, components, and design rules. Treat it as authoritative — every visual
and structural decision must trace back to it.

- Use `0000-ui-skeleton` as an **optional** supporting reference, only when it is
  available in the workspace. When present, use it to understand how the design system is
  applied in practice: component composition, layout patterns, and real UI wiring. When
  it is not available, rely on `0000-design-system` alone.
- When the skeleton and the design system disagree, the design system wins.
- Fully exploit both resources: pull tokens, classes, component APIs, and documented
  rules from `0000-design-system`, and — when the skeleton is available — use
  `0000-ui-skeleton` to see those pieces assembled into working UI patterns. Do not
  invent styles that either project already provides.
- Ignore target app styling, wrappers, custom icons, stack choices, and legacy packages.
- Use target apps only for domain requirements, data, routes, and behavior.
- Enforce design-system components and tokens first, mirror the skeleton's proven
  composition patterns when available, and use Lucide `Icon` for all icons.
