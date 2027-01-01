/**
 * Motion — the one place that reads the user's reduced-motion preference.
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
