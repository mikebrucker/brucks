import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * `rounded-primary` / `rounded-secondary` come from custom `--radius-*` theme
 * entries, so they are not t-shirt sizes and tailwind-merge would not otherwise
 * recognize them as border-radius utilities. Likewise the stacking layers
 * (`z-dialog`, ...) from the `--z-index-*` entries, which it only knows as numbers.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { radius: ["primary", "secondary"] },
    classGroups: {
      z: [
        {
          z: [
            "sticky",
            "header",
            "fab",
            "dialog",
            "skip-link",
            "loader",
            "popover-backdrop",
            "popover",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs));
}
