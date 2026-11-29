/**
 * Pattern E — Horizontal slide + text crossfade [estimate].
 * Media x ±100% -> 0 in 0.45s expo-out; text opacity crossfade 0.25s.
 * Used by the What I Build capability selector.
 */
import gsap from "gsap";
import { EASE, DUR } from "./motionTokens";

export type SlideDirection = 1 | -1;

/**
 * Slides `incoming` in from `direction` while pushing `outgoing` out the
 * opposite side. Both elements must be absolutely stacked in an
 * overflow-hidden frame.
 */
export function swapSlide(
  incoming: HTMLElement,
  outgoing: HTMLElement,
  direction: SlideDirection,
  reduced: boolean
): void {
  if (reduced) {
    gsap.set(outgoing, { autoAlpha: 0, xPercent: 0 });
    gsap.set(incoming, { autoAlpha: 1, xPercent: 0 });
    return;
  }
  gsap.killTweensOf([incoming, outgoing]);
  gsap.set(incoming, { autoAlpha: 1, xPercent: direction * 100 });
  gsap.set(outgoing, { autoAlpha: 1 });
  gsap.to(incoming, {
    xPercent: 0,
    duration: DUR.slide,
    ease: EASE.expo,
  });
  gsap.to(outgoing, {
    xPercent: direction * -100,
    duration: DUR.slide,
    ease: EASE.expo,
    onComplete: () => {
      gsap.set(outgoing, { autoAlpha: 0, xPercent: 0 });
    },
  });
}
