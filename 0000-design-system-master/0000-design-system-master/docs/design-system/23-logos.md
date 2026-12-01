## Logos & Brand Assets

Available from `@dgem/design-system/assets/logos/`:

```javascript
import logo from '@dgem/design-system/assets/logos/logo-agem.svg'
```

| Logo | Description |
|------|-------------|
| `logo-agem.svg` | AGEM icon + "AGEM" logotype, navy strokes and a light blue chevron (light mode) |
| `logo-agem-white.svg` | The same lockup with white strokes; the chevron keeps the brand light blue (dark mode / dark backgrounds) |
| `logo-agem-mark.svg` | The AGEM symbol without the logotype, for places too small for the lockup: the first crumb of the footer breadcrumb |
| `logo-agem-mark-white.svg` | The symbol with white strokes (dark mode / dark backgrounds) |
| `logo-dgem.svg`, `logo-dgem-white.svg` | Deprecated aliases that carry the AGEM artwork; removed in the next major release |
| `logo-cap.svg` | Capgemini full logo |
| `logo-cap-small.svg` | Capgemini mark only |
| `logo-cap-small-white.svg` | Capgemini mark in white (dark mode / dark backgrounds) |
| `logo-ball.svg` | AGEM ball icon (standalone) |
| `logo-{module}.svg` | Module logo (color) |
| `logo-{module}-grey.svg` | Module logo (greyscale) |
| `logo-{module}-white.svg` | Module logo, all white (monochrome placements on a dark background) |
| `logo-lumina-dark.svg` | Lumina dark-mode variant: white body, accent dots keep the brand light blue |

### Favicons

The canonical AGEM favicon set lives in `@dgem/design-system/assets/favicons/`. Every AGEM frontend uses it; no app ships its own.

| File | Purpose |
|------|---------|
| `favicon.ico` | Legacy multi-size ICO (browser tab, bookmarks) |
| `favicon-16.png` | 16x16 PNG |
| `favicon-32.png` | 32x32 PNG |
| `favicon-180.png` | Apple touch icon |
| `favicon-192.png` | Android home screen |
| `favicon-512.png` | PWA splash / install prompt |
| `site.webmanifest` | Web app manifest referencing the 192 and 512 icons |

The package is CSS-only, so nothing copies these files automatically. Each app copies the folder into its own `public/favicons/` and links it from `index.html`:

```html
<link rel="icon" type="image/x-icon" href="/favicons/favicon.ico" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicons/favicon-16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/favicons/favicon-180.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/favicons/favicon-192.png" />
<link rel="icon" type="image/png" sizes="512x512" href="/favicons/favicon-512.png" />
<link rel="manifest" href="/favicons/site.webmanifest" />
```

`site.webmanifest` carries `theme_color` `#121A38` (`--dgem-dark-blue`) and `background_color` `#F3F4F5` (the page background base). Its icon `src` values are relative to the manifest, so the set keeps working under a non-root Vite `base`. Override `name` and `short_name` per app; keep the icon paths and colors.

Pair the manifest with a matching meta tag in `index.html`:

```html
<meta name="theme-color" content="#121A38" />
```

### Logo Rules

1. **The AGEM logo (`logo-agem.svg`) must be visible on every screen** – both before and after login.
2. AGEM logo in the **header** (authenticated pages): `32px` height, left-aligned, links to home.
3. AGEM logo on the **login page**: `96px` height (`h-24`), centered above the page title.
4. Capgemini logo in footer is `24px` max-width.
5. Module logos in cards are `36px` height.
6. Use `-white` variant when placing a logo on a dark background.
7. **Dark mode swaps logos per theme.** The navy strokes of `logo-agem.svg` and the blue
   Capgemini spade disappear on dark surfaces. Render both variants and toggle with
   Tailwind dark utilities: `class="dark:hidden"` on the standard asset and
   `class="hidden dark:block"` on the `-white` one (the preset ships `darkMode: "class"`).
   Where the mark must stay branded in dark mode, pair `logo-lumina.svg` with
   `logo-lumina-dark.svg` instead: it turns the navy body white and keeps the light blue
   accent dots, so the module reads the same in both themes.
7. Use `-grey` variant for inactive/unselected module indicators.
8. Never stretch or recolor logos – use the provided variants.

### Login / Public Page Logo Usage

Login and unauthenticated pages follow a consistent brand layout:

1. **AGEM logo** (`logo-agem.svg`) – centered, `96px` height (`h-24`), above the page title.
2. **Capgemini spade** (`logo-cap-small.svg`) – fixed to the bottom-right corner, `24px` max-width, with `px-6 pb-6` padding from the viewport edge.
3. The login card itself has **no card wrapper** – content sits directly on the page background.
4. Button text reads **"Sign in with AGEM"** with a Lucide `LogIn` icon to the left of the text. The icon swaps to a CSS spinner while the OAuth redirect is in progress.
5. **Gradient background.** The login page uses the same `.gradient-bg` overlay as the rest of the app, rendered as a fixed `aria-hidden` layer behind the content over the `--color-page-bg` (`#F3F4F5`) base.
6. Loading state: replace the `LogIn` icon with a CSS-only spinner (`animate-spin rounded-full border-2`). Keep button text visible. Disable the button while loading.
7. Error state: if the URL contains an `?error` param, display an inline error banner above the button (red border, red text, rounded).

```html
<!-- Login page structure -->
<div class="min-h-screen flex flex-col relative">
  <main class="flex-1 flex items-center justify-center px-6 relative z-10">
    <div class="w-full max-w-sm text-center">
      <img src="logo-agem.svg" alt="AGEM" class="h-24 w-auto mx-auto mb-6" />
      <h1 class="text-3xl font-bold mb-2">{App Name}</h1>
      <p class="text-muted-foreground mb-10">{Description}</p>
      <button class="dgem-btn dgem-btn-lg dgem-btn--filled w-full gap-2">
        <LogIn size={16} /> Sign in with AGEM
      </button>
    </div>
  </main>
  <div class="flex justify-end px-6 pb-6 relative z-10">
    <img src="logo-cap-small.svg" alt="Capgemini" class="max-w-[24px] h-auto" />
  </div>
</div>
```
