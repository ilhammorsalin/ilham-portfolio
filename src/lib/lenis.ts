import type Lenis from "lenis";
import { NAV_HEIGHT } from "./animations/motionTokens";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
  if (typeof window !== "undefined") {
    window.__lenis = lenis;
  }
}

export function getLenis(): Lenis | null {
  return instance;
}

/**
 * Smooth-scroll to a section hash, offset by the fixed 36px nav.
 * Falls back to native scrolling when Lenis is absent (reduced motion).
 */
export function scrollToSection(hash: string) {
  if (hash === "#home") {
    if (instance) {
      instance.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, { offset: -NAV_HEIGHT, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
