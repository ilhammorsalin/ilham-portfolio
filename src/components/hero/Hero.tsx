"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { DUR, EASE, STICKY_TOP } from "@/lib/animations/motionTokens";
import { WORDMARK_HERO } from "@/lib/animations/glyphStagger";
import { scrollToSection } from "@/lib/lenis";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { GlyphWordmark } from "./GlyphWordmark";

/** Three.js scene is lazy-loaded; the still image is only used when motion is reduced. */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * 01 — Hero.
 * Load sequence:
 *   the shader gradient is the background as soon as the scene chunk is
 *   ready (no still image flashes underneath it); labels + nav fade in
 *   immediately, then MORSALIN reveals itself one shuffled letter at a time
 *   over ~5s (Pattern B variant), one line, Chakra Petch 700, justified
 *   edge-to-edge; letter order reshuffles every load.
 * The wordmark is held back until the shader has painted its first frame,
 * so the load state is a clean void black with no text on it; MORSALIN then
 * arrives with the gradient, empty and assembling.
 * Scroll: background + labels scroll at 1.0x; the wordmark stays pinned at
 * top 44px (Pattern G), overlaps the intro, then releases.
 */
export function Hero() {
  const labelsRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [sceneReady, setSceneReady] = useState(false);
  const wordmarkVisible = reduced || sceneReady;
  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  // Safety net: if WebGL is blocked or the scene throws, reveal the wordmark
  // anyway rather than leaving the hero permanently empty. Reduced motion
  // skips it — `wordmarkVisible` is already true there.
  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => setSceneReady(true), 3000);
    return () => window.clearTimeout(t);
  }, [reduced]);

  useEffect(() => {
    setupGsap();
    if (reduced) {
      gsap.set(labelsRef.current, { opacity: 1 });
      return;
    }
    const tl = gsap.timeline();
    // Labels fade in as soon as JS is ready — no boot hold.
    tl.to(
      labelsRef.current,
      {
        opacity: 1,
        duration: DUR.navFade,
        ease: EASE.hover,
      },
      0,
    );
    return () => {
      tl.kill();
    };
  }, [reduced]);

  // Reveal begins as soon as the wordmark mounts (scene painted).
  const glyphStart = 0;

  return (
    <section id="home" aria-label="Intro" className="relative">
      <div className="relative flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-void">
        {/* Background layer */}
        <div className="pointer-events-none absolute inset-0">
          {/* Reduced motion never mounts the shader, so the still image is
              the background there only — it never flashes under the canvas. */}
          {reduced && (
            <Image
              src="/images/hero-fallback.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-60"
            />
          )}
          {!reduced && <HeroScene onReady={handleSceneReady} />}
        </div>

        {/* Wordmark in flow at the top */}
        <div
          className="relative z-10 px-[3vw]"
          style={{ paddingTop: STICKY_TOP }}
        >
          {/* Size calibrated to MORSALIN's natural width in Chakra Petch 700
              (measured 4.913em) so the justified line lands edge-to-edge.
              Pushed close to the container width, which both enlarges the
              glyphs and pulls the gaps down to ~4% of the glyph size
              (~15px under a 346px glyph) instead of the ~40px slack the
              old height-only cap left on tall viewports. */}
          <div className="w-full" style={{ fontSize: "min(32vh, 18.5vw)" }}>
            {wordmarkVisible && (
              <GlyphWordmark
                animated
                startAt={glyphStart}
                text={WORDMARK_HERO}
                layout="justified"
                face="hero"
              />
            )}
          </div>
        </div>

        {/* Bottom CTA + labels in flow at the bottom */}
        <div
          ref={labelsRef}
          className="boot-fade relative z-10 flex flex-col gap-6 px-6 pb-8 opacity-0 md:px-10 md:pb-10"
        >
          <div className="flex justify-center">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#work");
              }}
              className="invert-fill border border-hairline px-6 py-3 label-caps"
            >
              View Projects
            </a>
          </div>
          <div className="flex items-end justify-between">
            <p className="label-caps text-fog">
              Computer Science Student / Developer
            </p>
            <p className="label-caps flex items-center gap-2 text-fog">
              Scroll to explore
              <ArrowDown size={12} strokeWidth={1.5} aria-hidden />
            </p>
          </div>
        </div>
      </div>

      <noscript>
        <style>{".boot-fade{opacity:1!important}"}</style>
      </noscript>
    </section>
  );
}
