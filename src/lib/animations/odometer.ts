/**
 * Pattern F — Odometer digit roll [estimate].
 * Clipped digit columns, y -> target offset, 1.0s expo-out,
 * 0.05s stagger per digit, plays once when the row enters the viewport
 * (trigger `top 85%`).
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DUR, EASE } from "./motionTokens";

export const ODOMETER_START = "top 85%";

/**
 * Rolls one digit column (a vertical strip of 0-9) so that `digit`
 * ends up visible in the 1em clip window. Column moves up (negative
 * yPercent) through the strip, like a mechanical counter.
 */
export function rollDigitColumn(
  column: HTMLElement,
  digit: number,
  delay: number,
  reduced: boolean
): void {
  const targetPercent = -digit * 10; // 10 digits in the strip; each digit = 10%
  if (reduced) {
    gsap.set(column, { yPercent: targetPercent });
    return;
  }
  gsap.fromTo(
    column,
    { yPercent: 0 },
    {
      yPercent: targetPercent,
      duration: DUR.odometer,
      ease: EASE.expo,
      delay,
    }
  );
}

/**
 * Creates the once-only viewport trigger for a metrics row.
 * Returns a cleanup function.
 */
export function createOdometerTrigger(
  el: HTMLElement,
  onEnter: () => void,
  reduced: boolean
): () => void {
  if (reduced) {
    onEnter();
    return () => undefined;
  }
  const st = ScrollTrigger.create({
    trigger: el,
    start: ODOMETER_START,
    once: true,
    onEnter,
  });
  return () => st.kill();
}
