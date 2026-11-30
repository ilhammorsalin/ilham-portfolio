/**
 * Pattern B (variant) — Glyph flicker.
 * Glyphs are painted at full opacity in the server HTML (the hero wordmark
 * is the LCP element, so it must never start at opacity 0). After hydration
 * each glyph blinks — quick dips and recoveries — like a failing neon sign,
 * settling at full opacity. The ORDER of the letters is shuffled on every run
 * (Fisher-Yates), so the sequence is randomized each load.
 * All delays are relative to sequence start (sequence itself starts as the
 * boot overlay clears).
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
const STAGGER = 0.06;
/** Extra random start jitter per glyph, seconds. */
const JITTER = 0.04;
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
  // Start from painted state: never hide the LCP element behind JS
  gsap.set(glyphs, { opacity: 1 });
  shuffle(glyphs.length).forEach((glyphIdx, i) => {
    const el = glyphs[glyphIdx];
    const tl = gsap.timeline({
      delay: startAt + i * STAGGER + Math.random() * JITTER,
    });
    const dips = MIN_DIPS + Math.floor(Math.random() * (MAX_DIPS - MIN_DIPS + 1));
    for (let d = 0; d < dips; d++) {
      // drop to a dim value, then recover
      tl.to(el, { opacity: 0.08 + Math.random() * 0.22, duration: 0.06 + Math.random() * 0.1 });
      tl.to(el, { opacity: 1, duration: 0.04 + Math.random() * 0.04 });
    }
    // settle: stay visible for good
    tl.to(el, { opacity: 1, duration: 0.16, ease: "power2.out" });
  });
}
