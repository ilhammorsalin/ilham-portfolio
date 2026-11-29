/**
 * Pattern G — Sticky overlap [observed].
 * The hero wordmark stays pinned near the top (top: 44px) while the hero
 * background and bottom labels scroll up at 1.0x, overlaps the intro
 * section, then releases and scrolls off.
 *
 * Implemented with CSS `position: sticky` inside a tall hero section:
 *   - hero section height: 100svh (visual) + OVERLAP_RUNWAY (scroll runway)
 *   - intro section pulls itself up over the runway with a negative margin
 *   - wordmark z-index sits ABOVE the intro (wordmark overlaps, not hides)
 * Dropped below 768px and under prefers-reduced-motion (globals.css
 * `.sticky-release` falls back to static positioning).
 */
import { STICKY_TOP } from "./motionTokens";

export const OVERLAP_RUNWAY = "40svh";
export const STICKY_TOP_CLASS = "sticky top-[44px] z-40";

export const STICKY = {
  topPx: STICKY_TOP,
  runWay: OVERLAP_RUNWAY,
} as const;
