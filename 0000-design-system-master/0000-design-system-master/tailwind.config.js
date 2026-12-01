const plugin = require("tailwindcss/plugin");
const dgemPlugin = require("./src/plugin");

/* A token that accepts Tailwind's opacity modifier. Tailwind substitutes
   `<alpha-value>` with the modifier, or with 1 when there is none, so
   `bg-primary` and `bg-primary/10` both resolve from the same token. */
const withAlpha = (token) =>
  `color-mix(in srgb, var(${token}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  /* The package ships its component classes inside `@layer components`, which
     Tailwind treats as purgeable. A class the app composes at runtime
     (``dgem-event--${tone}``) or renders from stored content (documentation
     HTML) never appears in the scanned source, so it would be dropped from the
     build and the component would silently lose its styling. Keep the whole
     `dgem-` layer. */
  safelist: [{ pattern: /^dgem-/ }],
  /* Dark mode is class-driven (`class="dark"` on an ancestor), matching the
     `.dark` selector in tokens.css. This enables `dark:` utilities such as the
     theme-dependent logo swap. */
  darkMode: "class",
  theme: {
    /* ─── Font Family ─── */
    fontFamily: {
      sans: ["Ubuntu", "sans-serif"],
      mono: ["Ubuntu Mono", "monospace"],
    },

    /* ─── Font Size (Figma typography scale) ─── */
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1.4" }],       // 12px – Small Text
      sm: ["0.875rem", { lineHeight: "1.6" }],       // 14px – Body / H4
      base: ["1rem", { lineHeight: "1.5" }],          // 16px – H3 / Body1
      lg: ["1.125rem", { lineHeight: "1.5" }],        // 18px – Toolbar Title
      xl: ["1.25rem", { lineHeight: "1.3" }],         // 20px – H2
      "2xl": ["1.5rem", { lineHeight: "1.2" }],       // 24px – H1 / H5
      "3xl": ["1.75rem", { lineHeight: "1.2" }],      // 28px – Display
    },

    /* ─── Font Weight ─── */
    fontWeight: {
      light: "300",
      normal: "400",
      medium: "500",
      bold: "700",
    },

    /* ─── Letter Spacing (Figma percentages → em) ─── */
    letterSpacing: {
      tighter: "-0.02em",
      tight: "-0.01em",
      normal: "0",
      wide: "0.01em",
      wider: "0.02em",
      widest: "0.03em",
    },

    /* ─── Border Radius ─── */
    borderRadius: {
      none: "0",
      sm: "0.25rem",     // 4px
      DEFAULT: "0.5rem",  // 8px
      md: "0.75rem",      // 12px
      lg: "1rem",         // 16px
      xl: "1.5rem",       // 24px
      full: "9999px",     // pill / circle
    },

    /* ─── Colors ─── */
    colors: {
      transparent: "transparent",
      current: "currentColor",

      /* Brand */
      white: "#FFFFFF",
      black: "#000000",

      /* AGEM Primary Palette */
      dgem: {
        "dark-blue": "#121A38",
        blue: "#0058AB",
        turquoise: "#02CDC9",   // "AGEM Cyan" on the Figma palette sheet
        "light-blue": "#1DB8F2",
        grape: "#AE3EC9",
        violet: "#6741D9",
        green: "#38B24C",
        lime: "#82C91E",
        yellow: "#FFC200",
        orange: "#FF922A",
        red: "#FF304D",
        "blue-50": "#E6F1F7",
        "light-blue-100": "#D2F1FC",
        "light-blue-300": "#77D4F7",
      },

      /* Neutral / Grey Scale (Figma primitive ramp) */
      grey: {
        50: "#FAFAFA",
        100: "#F5F5F5",
        200: "#ECECEC",
        300: "#D4D4D4",
        400: "#A3A3A3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
      },

      /* Semantic. The 50/100 steps are the pill and banner tints; 700 is the
         label on that tint. The DEFAULT steps are hues, not text colours:
         none of them clears 4.5:1 as 12px text on its own 50 fill. */
      red: {
        DEFAULT: "#E30021",
        light: "#FF816E",
        50: "#FFE8EB",
        100: "#FFD0D6",
        700: "#C4001C",
      },
      yellow: {
        DEFAULT: "#FF9C29",
        50: "#FFF4E6",
        100: "#FFE8CC",
        600: "#E58921",
        700: "#A85A00",
      },
      green: {
        DEFAULT: "#178C3D",
        50: "#E8F7ED",
        100: "#CFF0D8",
        700: "#12752F",
      },
      brown: {
        DEFAULT: "#AA7243",
      },

      /* Dark gradient (page background, dark mode only; mirrors tokens.css) */
      "gradient-dark": {
        base: "#171717",
        start: "#121A38",
        end: "#262626",
        "glow-primary": "rgba(29, 184, 242, 0.16)",
        "glow-cyan": "rgba(2, 205, 201, 0.12)",
        "glow-grape": "rgba(174, 62, 201, 0.10)",
      },

      /* Sticky notes (workshop canvases; mirrors tokens.css). A domain
         palette: paper stays paper in both themes. */
      sticky: {
        yellow: "#FDE68A",
        pink: "#FBCFE8",
        blue: "#BFDBFE",
        green: "#BBF7D0",
        purple: "#DDD6FE",
        orange: "#FED7AA",
        ink: "#121A38",
      },

      /* Chart series (categorical; mirrors tokens.css). Aliases, so they flip
         with the theme. A series is a category, never a status. */
      chart: {
        1: withAlpha("--chart-1"),
        2: withAlpha("--chart-2"),
        3: withAlpha("--chart-3"),
        4: withAlpha("--chart-4"),
        5: withAlpha("--chart-5"),
        6: withAlpha("--chart-6"),
        7: withAlpha("--chart-7"),
        8: withAlpha("--chart-8"),
      },

      /* Aliases (CSS custom property references)
         Wrapped in color-mix so Tailwind's opacity modifier works: `bg-primary`
         resolves to the token at full strength, `bg-primary/10` to a tenth of
         it. A bare `var(--color-primary)` would silently ignore the `/10`. */
      primary: withAlpha("--color-primary"),
      "primary-foreground": withAlpha("--color-primary-foreground"),
      secondary: withAlpha("--color-secondary"),
      "secondary-foreground": withAlpha("--color-secondary-foreground"),
      accent: withAlpha("--color-accent"),
      "accent-foreground": withAlpha("--color-accent-foreground"),
      destructive: withAlpha("--color-destructive"),
      "destructive-foreground": withAlpha("--color-destructive-foreground"),
      "success-foreground": withAlpha("--color-success-foreground"),
      "warning-foreground": withAlpha("--color-warning-foreground"),
      "danger-foreground": withAlpha("--color-danger-foreground"),
      "info-foreground": withAlpha("--color-info-foreground"),
      muted: withAlpha("--color-muted"),
      "muted-foreground": withAlpha("--color-muted-foreground"),
      background: withAlpha("--color-background"),
      foreground: withAlpha("--color-foreground"),
      border: withAlpha("--color-border"),
      "border-strong": withAlpha("--color-border-strong"),
      ring: withAlpha("--color-ring"),
      card: withAlpha("--color-card"),
      "card-foreground": withAlpha("--color-card-foreground"),
    },

    /* ─── Box Shadow ─── */
    boxShadow: {
      sm: "0 1px 2px 0 rgba(18,26,56,0.05)",
      DEFAULT: "0 1px 3px 0 rgba(18,26,56,0.10), 0 1px 2px 0 rgba(18,26,56,0.06)",
      md: "0 4px 6px -1px rgba(18,26,56,0.10), 0 2px 4px -1px rgba(18,26,56,0.06)",
      lg: "0 10px 15px -3px rgba(18,26,56,0.10), 0 4px 6px -2px rgba(18,26,56,0.05)",
      xl: "0 20px 25px -5px rgba(18,26,56,0.10), 0 10px 10px -5px rgba(18,26,56,0.04)",
      none: "none",
    },

    extend: {
      /* ─── Spacing extensions (button padding) ─── */
      spacing: {
        4.5: "1.125rem",  // 18px
        13: "3.25rem",    // 52px
      },

      /* ─── Transition ─── */
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [dgemPlugin],
};
