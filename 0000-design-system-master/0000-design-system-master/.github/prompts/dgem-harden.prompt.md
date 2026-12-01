---
agent: agent
description: Make an AGEM surface production-ready — error handling, empty and loading states, i18n, text overflow, and edge cases.
---

# /dgem-harden — production readiness

Take the target surface from "happy path" to production. Add the states and safeguards
real usage needs, using AGEM components and tokens.

Load the `dgem-design` skill and
[`reference/product-surfaces.md`](../skills/dgem-design/reference/product-surfaces.md).

## Add / fix
1. **Empty states** — first-run and no-data views for every list, table, and panel.
   Design them as first-class (especially session lobby/waiting/ended and no-results
   views).
2. **Loading states** — skeletons or spinners for async regions; never a blank flash.
3. **Error states** — inline validation, request failures, and permission/governance
   blocks. Red only for real errors, with a clear recovery path.
4. **Text robustness** — long strings, long names, long headings: test at every
   breakpoint; no overflow; truncate or wrap with `text-wrap: pretty`.
5. **i18n** — no concatenated sentences; leave room for longer translations; don't bake
   text into images/icons.
6. **Edge cases** — zero / one / many; very large numbers and tables; offline; disabled
   and read-only permissions.
7. **Feedback** — confirmation dialogs (`max-w-md`) for data-loss actions; green 3s save
   feedback for inline saves; keep the user on the page.

Report the states added, then verify responsive behavior and dark mode.
