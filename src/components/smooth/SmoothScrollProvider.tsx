"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LENIS_CONFIG } from "@/lib/animations/motionTokens";
import { setLenis } from "@/lib/lenis";

/**
 * Pattern A — Inertial smooth scroll [estimate].
 * Lenis initialized once in the root layout, synced with ScrollTrigger.
 * Skipped entirely under prefers-reduced-motion (Section 8).
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    setupGsap();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis(LENIS_CONFIG);
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsapTickerAdd(raf);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    let refreshRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(refreshRaf);
      ro.disconnect();
      window.removeEventListener("load", onLoad);
      gsapTickerRemove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}

/* gsap.ticker helpers kept local so this module stays tree-shakeable */
import { gsap } from "gsap";
function gsapTickerAdd(fn: (time: number) => void) {
  gsap.ticker.add(fn);
}
function gsapTickerRemove(fn: (time: number) => void) {
  gsap.ticker.remove(fn);
}
