/**
 * Pattern C — Inset-to-full-bleed expand [observed].
 * Card width ~68vw -> 100vw as it reaches viewport center.
 * Implemented as a scrubbed ScrollTrigger timeline
 * (start `top 80%`, end `center center` — per DESIGN.md Section 9-03).
 * The caption reveal is owned by the card itself (first-view flicker);
 * this pattern only drives the width.
 * Desktop only; <768px and reduced motion render statically full-width.
 */
import gsap from "gsap";
import { EASE } from "./motionTokens";

export const INSET_WIDTH = "68vw";
export const FULL_WIDTH = "100vw";

export function createInsetExpand(card: HTMLElement, reduced: boolean): () => void {
  if (reduced) {
    gsap.set(card, { width: FULL_WIDTH });
    return () => undefined;
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 80%",
        end: "center center",
        scrub: true,
      },
    });
    tl.fromTo(
      card,
      { width: INSET_WIDTH },
      { width: FULL_WIDTH, ease: EASE.expo }
    );
  });

  mm.add("(max-width: 767px)", () => {
    gsap.set(card, { width: FULL_WIDTH });
  });

  return () => mm.revert();
}
