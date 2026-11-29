/**
 * Pattern D — Invert-fill hover [estimate].
 * bg transparent -> #FFF, text -> #000, arrow badge appears, 0.15-0.2s,
 * reverses on leave. Implemented as CSS (.invert-fill / .cta-frame in
 * globals.css) so it also works without JS; this module is the single
 * source of truth for the timing values used there.
 *
 * Variants:
 *  - .invert-fill      solid fill on hover (CTAs: VIEW PROJECT, EMAIL ME)
 *  - .cta-frame        bordered fill to #E5E5E5 (work-grid card CTAs)
 *  - .journey-row      full-row invert (Journey date rows)
 */
export const INVERT_FILL = {
  /** 0.15-0.2s per Section 7 */
  durationMs: 180,
  ease: "cubic-bezier(0.25, 1, 0.5, 1)",
} as const;

export const CTA_FRAME = {
  durationMs: 200,
  ease: "cubic-bezier(0.25, 1, 0.5, 1)",
} as const;

export const JOURNEY_ROW = {
  durationMs: 150,
  ease: "cubic-bezier(0.25, 1, 0.5, 1)",
} as const;
