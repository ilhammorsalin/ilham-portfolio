/**
 * Pattern B (variant) — Glyph reveal.
 * Glyphs start invisible and arrive one at a time, each fading smoothly up
 * to full opacity, until the whole word holds. The ORDER of the letters is
 * shuffled on every run (Fisher-Yates) and the gap between arrivals is
 * randomized, so the word assembles in a different jumble each load while the
 * whole reveal still fits inside ~5s.
 * All delays are relative to sequence start (the hero wordmark mounts once
 * the scene has painted, so that is the sequence start).
 *
 * Timings target glyphs by INDEX, not character. WORDMARK_HERO's 8 glyphs
 * are all unique, but the index keying keeps the footer / longer marks safe.
 */
import gsap from "gsap";

/** Footer brand mark — 5 glyphs spread edge-to-edge in equal slots. */
export const WORDMARK = "ILHAM";
/** Hero wordmark — MORSALIN alone, one giant ultra-condensed line. */
export const WORDMARK_HERO = "MORSALIN";

/**
 * Total seconds the arrival window spans, first glyph starting to last.
 * Slightly under 4s so the final 1s fade lands the completed word at ~5s.
 */
export const REVEAL_SPAN = 4;
/** Length of a single glyph's final fade-in, seconds — a slow glow-up. */
const FADE_IN = 1;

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
 * Runs the randomized reveal inside `scope`.
 * Glyph elements must carry [data-glyph-index="<i>"].
 * Respects prefers-reduced-motion by resolving instantly.
 */
export function runGlyphReveal(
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
  // Everything waits its turn: the word assembles from nothing.
  gsap.set(glyphs, { opacity: 0 });

  const n = glyphs.length;
  if (n === 0) return;
  // One equal time slot per glyph; each glyph arrives at a random point
  // inside its own slot, so the order AND the spacing read as random while
  // the last arrival still lands inside REVEAL_SPAN.
  const slot = REVEAL_SPAN / n;
  shuffle(n).forEach((glyphIdx, i) => {
    const el = glyphs[glyphIdx];
    const tl = gsap.timeline({
      delay: startAt + i * slot + Math.random() * slot * 0.5,
    });
    // One smooth fade from invisible to full — no blink, no flicker.
    tl.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: FADE_IN, ease: "power2.out" },
    );
  });
}
