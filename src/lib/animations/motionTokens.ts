/**
 * Motion tokens (DESIGN.md Section 6 + Section 10 timing summary).
 * GSAP ease names are registered in gsapSetup.ts.
 * No bounce, elastic, or overshoot anywhere.
 */
export const EASE = {
  /** Default: cubic-bezier(0.16, 1, 0.3, 1) */
  expo: "expo-out",
  /** Secondary (hovers, load fade): cubic-bezier(0.25, 1, 0.5, 1) */
  hover: "hover-out",
  /** Card swipe: cubic-bezier(0.76, 0, 0.24, 1) — slow start and slow end */
  slide: "slide-inout",
  /** Framer Motion cubic-bezier arrays (small UI transitions only) */
  framerHover: [0.25, 1, 0.5, 1],
  framerExpo: [0.16, 1, 0.3, 1],
} as const;

export const DUR = {
  micro: 0.18, // hover micro 150-200ms
  navFade: 0.4, // hero canvas + nav fade-in
  bootHold: 1.0, // solid black before the reveal
  expand: 0.4, // Pattern C one-shot equivalent
  caption: 0.3, // caption fade-in after expand
  slide: 0.9, // Pattern E visual slide — deliberately unhurried
  crossfade: 0.3, // Pattern E text crossfade
  odometer: 1.0, // Pattern F digit roll
  odometerStagger: 0.05,
  glyphMax: 1.2, // Pattern B longest glyph
} as const;

/** Lenis config (Section 7 Pattern A, [estimate] lerp ~0.09). */
export const LENIS_CONFIG = { lerp: 0.09 } as const;

/** Fixed nav height — scroll offsets + Pattern G pin top. */
export const NAV_HEIGHT = 36;
/** Pattern G — wordmark pinned top offset. */
export const STICKY_TOP = 44;
