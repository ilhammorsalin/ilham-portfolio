"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { DUR, EASE, STICKY_TOP } from "@/lib/animations/motionTokens";
import { OVERLAP_RUNWAY } from "@/lib/animations/stickyOverlap";
import { WORDMARK_HERO } from "@/lib/animations/glyphStagger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { GlyphWordmark } from "./GlyphWordmark";

/** Three.js scene is lazy-loaded with a static image fallback (Section 11). */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * 01 — Hero.
 * Load sequence [observed shape, estimate timing]:
 *   0-1.0s solid black -> 1.0-1.4s canvas/nav/labels fade in ->
 *   randomized flicker reveal of MORSALIN (Pattern B variant), one line,
 *   Chakra Petch 700, justified edge-to-edge; letter order
 *   reshuffles every load.
 * Scroll: background + labels scroll at 1.0x; the wordmark stays pinned at
 * top 44px (Pattern G), overlaps the intro, then releases.
 */
export function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setupGsap();
    const overlay = overlayRef.current;
    if (reduced) {
      gsap.set(canvasWrapRef.current, { opacity: 1 });
      gsap.set(labelsRef.current, { opacity: 1 });
      if (overlay) gsap.set(overlay, { autoAlpha: 0 });
      return;
    }
    const tl = gsap.timeline();
    // 1) solid #000 for 1.0s, then overlay fades out over 0.4s
    tl.to(overlay, {
      autoAlpha: 0,
      duration: DUR.navFade,
      ease: EASE.hover,
    }, DUR.bootHold);
    // 2) hero canvas + bottom labels fade in with it
    tl.to(canvasWrapRef.current, {
      opacity: 1,
      duration: DUR.navFade,
      ease: EASE.hover,
    }, DUR.bootHold);
    tl.to(labelsRef.current, {
      opacity: 1,
      duration: DUR.navFade,
      ease: EASE.hover,
    }, DUR.bootHold);
    return () => {
      tl.kill();
    };
  }, [reduced]);

  const glyphStart = reduced ? 0 : DUR.bootHold + DUR.navFade;

  return (
    <section id="home" aria-label="Intro" className="relative">
      <div className="relative" style={{ height: `calc(100svh + ${OVERLAP_RUNWAY})` }}>
        {/* Background layer — scrolls away at 1.0x (not sticky) */}
        <div className="absolute top-0 left-0 h-[100svh] w-full overflow-hidden bg-void">
          {/* static fallback; the shader canvas fades in above it */}
          <Image
            src="/images/hero-fallback.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />
          <div ref={canvasWrapRef} className="boot-fade absolute inset-0 opacity-0">
            {!reduced && <HeroScene />}
          </div>
          {/* bottom labels */}
          <div
            ref={labelsRef}
            className="boot-fade absolute bottom-0 left-0 right-0 flex items-end justify-between px-6 pb-8 opacity-0 md:px-10 md:pb-10"
          >
            <p className="label-caps text-fog">
              Computer Science Student / Developer
            </p>
            <p className="label-caps flex items-center gap-2 text-fog">
              Scroll to explore
              <ArrowDown size={12} strokeWidth={1.5} aria-hidden />
            </p>
          </div>
        </div>

        {/* Pinned wordmark — sticky top 44px, z above the intro (Pattern G) */}
        <div
          className="sticky-release pointer-events-none z-40 px-[3vw]"
          style={{
            position: "sticky",
            top: STICKY_TOP,
            height: "22vh",
            display: "flex",
            alignItems: "flex-start",
          }}
        >
          {/* Size calibrated to MORSALIN's natural width in Chakra Petch 700
              (measured 4.913em) so the justified line lands edge-to-edge with
              ~14px gaps on desktop and ~4px on mobile. */}
          <div className="w-full" style={{ fontSize: "min(28.4vh, 17.75vw)" }}>
            <GlyphWordmark
              animated
              startAt={glyphStart}
              text={WORDMARK_HERO}
              layout="justified"
              face="hero"
            />
          </div>
        </div>
      </div>

      {/* Boot overlay: solid black for the first second, then fades.
          pointer-events-none + GSAP autoAlpha keep it non-blocking. */}
      <div
        ref={overlayRef}
        id="boot-overlay"
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] bg-black"
        style={{ opacity: 1 }}
      />
      <noscript>
        <style>{"#boot-overlay{display:none!important}.boot-fade{opacity:1!important}"}</style>
      </noscript>
    </section>
  );
}
