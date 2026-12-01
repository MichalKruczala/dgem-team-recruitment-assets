# Security Policy

`@dgem/design-system` is the centralized, framework-agnostic design-token package
for the AGEM platform. It ships CSS custom
properties, component CSS, a Tailwind preset/plugin, a SCSS mirror, and static
assets. It contains **no runtime application code** — the only executable code is
the local build tooling (Node scripts + PostCSS) used to produce `dist/dgem.css`.

This policy covers the package itself; vulnerabilities in **consuming
applications** should be reported through that application's own security process.

## Supported Versions

Security fixes are applied to the latest `1.0.x` release. Always upgrade to the
most recent published version before reporting an issue.

| Version | Supported |
|---------|-----------|
| 1.0.x (latest) | Yes |
| < 1.0.0 / pre-release | No |

## Reporting a Vulnerability

**Please do not open a public GitHub issue or pull request for security
problems.** Use private disclosure instead:

1. **Preferred:** open a private report via GitHub on the
   [`capgemini-ibonext-dgem/0000-design-system`](https://github.com/capgemini-ibonext-dgem/0000-design-system)
   repository → **Security → Report a vulnerability** (GitHub private vulnerability
   reporting).
2. **Alternative:** contact the AGEM platform maintainers / Capgemini security
   team through your internal security channel.

> Maintainers: replace this line with the team's monitored security contact
> (e.g. a security distribution list) so reporters have a non-GitHub fallback.

When reporting, please include:

- A description of the issue and its potential impact.
- The package version (`npm ls @dgem/design-system` or `package.json`).
- Steps to reproduce, affected files/exports, and a proof of concept if possible.
- Any suggested remediation.

### Response targets

- **Acknowledgement:** within 3 business days.
- **Triage / severity assessment:** within 10 business days.
- **Fix & release:** prioritized by severity; coordinated disclosure once a fix is
  available. Please give maintainers reasonable time to remediate before any
  public disclosure.

## Scope

Because this package ships styles and tokens rather than application logic, the
realistic security surface is limited. In scope:

- **Supply-chain / dependencies** — vulnerable or malicious `devDependencies`
  (e.g. PostCSS, autoprefixer, cssnano, stylelint) or build scripts under
  `scripts/`.
- **Malicious content in shipped assets** — e.g. crafted SVG/CSS in
  `src/assets/` or generated `dist/dgem.css`.
- **CSS-based injection vectors** — values that could enable CSS injection,
  data exfiltration via CSS, or `url()`-based requests in consumers.
- **Integrity of published artifacts** on the npm registry.

Out of scope:

- Vulnerabilities in consuming applications or their bundlers/runtimes.
- Issues requiring a modified local build or already-compromised developer
  machine.
- Visual/design defects with no security impact (use a normal issue).

## Handling Dependencies

- Build/lint dependencies are dev-only and are **not** shipped to consumers
  (the published `files` allowlist contains `src/`, `tailwind.config.js`, and
  `postcss.config.js` only).
- Run `npm audit` before publishing and keep `devDependencies` current.
- `package-lock.json` is intentionally not committed for this package; pin and
  review dependency updates during release.

## Secure Usage Guidance for Consumers

- Import from `@dgem/design-system` rather than copying token values, so security
  and correctness fixes propagate.
- Never interpolate untrusted input into inline `style` attributes or dynamic
  `var(--…)` values without validation — that is a CSS-injection risk in the
  consuming app, not in this package.
- Pin the package version and review changelog entries (`CHANGELOG.md`) before
  upgrading.
