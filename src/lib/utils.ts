/**
 * Shared class-name helper — joins conditional classes with clsx, then lets
 * tailwind-merge resolve conflicts so a caller's className overrides defaults.
 */
import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Custom @theme tokens in index.css must be registered here, or tailwind-merge
// won't treat them as conflicting with built-in utilities of the same group.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["ui"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
