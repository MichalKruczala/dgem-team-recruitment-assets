import dgemPreset from "@dgem/design-system/tailwind-config";
import animate from "tailwindcss-animate";

/** The AGEM preset owns every token (colors, type scale, radius, shadows).
 *  This app adds only its content globs and the enter/exit animation utilities. */
/** @type {import('tailwindcss').Config} */
export default {
  presets: [dgemPreset],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  plugins: [animate],
};
