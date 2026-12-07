import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** The AGEM type scale ships as `.text-*` component classes. Without this, tailwind-merge reads them as colours
 *  and silently drops one when a real text colour follows (e.g. `text-caption text-muted-foreground`). */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "h3", "h4", "h5", "toolbar-title", "body", "body1", "body2", "small", "caption"] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
