/**
 * Pattern B (variant) — Glyph flicker reveal.
 * Each glyph flickers from a vanished state (opacity 0) to visible:
 * quick blinks and dips before settling at full opacity, like a failing
 * neon sign. The ORDER of the letters is shuffled on every run
 * (Fisher-Yates), so the reveal sequence is randomized each load.
 * All delays are relative to sequence start (sequence itself starts after
 * the 1.0s black + 0.4s fade-in).
 *
 * Timings target glyphs by INDEX, not character. WORDMARK_HERO's 8 glyphs
 * are all unique, but the index keying keeps the footer / longer marks safe.
 */
import gsap from "gsap";

/** Footer brand mark — 5 glyphs spread edge-to-edge in equal slots. */
export const WORDMARK = "ILHAM";
/** Hero wordmark — MORSALIN alone, one giant ultra-condensed line. */
export const WORDMARK_HERO = "MORSALIN";

/** Seconds between consecutive glyph flickers. */
const STAGGER = 0.15;
/** Extra random start jitter per glyph, seconds. */
const JITTER = 0.06;
/** On/off dips before a glyph settles, randomized per glyph. */
const MIN_DIPS = 1;
const MAX_DIPS = 2;

/** Fisher-Yates shuffle of [0, n). New order on every call. */
function shuffle(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * Runs the randomized flicker reveal inside `scope`.
 * Glyph elements must carry [data-glyph-index="<i>"].
 * Respects prefers-reduced-motion by resolving instantly.
 */
export function runGlyphFlicker(
  scope: HTMLElement,
  startAt: number,
  reduced: boolean,
) {
  const glyphs = Array.from(scope.querySelectorAll<HTMLElement>("[data-glyph-index]"));
  if (reduced) {
    gsap.set(glyphs, { opacity: 1 });
    return;
  }
  // Kill any tweens left by a previous run (StrictMode double-mount safe)
  gsap.killTweensOf(glyphs);
  gsap.set(glyphs, { opacity: 0 });
  shuffle(glyphs.length).forEach((glyphIdx, i) => {
    const el = glyphs[glyphIdx];
    const tl = gsap.timeline({
      delay: startAt + i * STAGGER + Math.random() * JITTER,
    });
    const dips = MIN_DIPS + Math.floor(Math.random() * (MAX_DIPS - MIN_DIPS + 1));
    for (let d = 0; d < dips; d++) {
      // brief flash on, then drop to a dim value
      tl.to(el, { opacity: 1, duration: 0.04 + Math.random() * 0.04 });
      tl.to(el, { opacity: 0.08 + Math.random() * 0.22, duration: 0.06 + Math.random() * 0.1 });
    }
    // settle: stay visible for good
    tl.to(el, { opacity: 1, duration: 0.16, ease: "power2.out" });
  });
}
