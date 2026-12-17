"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { WORDMARK, WORDMARK_HERO, runGlyphReveal } from "@/lib/animations/glyphStagger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface GlyphWordmarkProps {
  /** Wordmark text. Defaults to the 5-glyph footer brand mark. */
  text?: string;
  /** Run the randomized glyph reveal (hero only). Footer renders static. */
  animated?: boolean;
  /** Delay before the sequence starts, seconds (absolute from mount). */
  startAt?: number;
  /**
   * "slots" — each glyph centered in an equal flex-1 slot (footer ILHAM).
   * "justified" — single line, natural widths, gaps equalized edge-to-edge.
   * "stacked" — words on separate lines, each justified edge-to-edge.
   */
  layout?: "slots" | "justified" | "stacked";
  /** "display" = Chakra Petch 700 (brand marks); "hero" = Chakra Petch 700 hero face. */
  face?: "display" | "hero";
  className?: string;
}

/** Vertical gap between stacked word lines. */
const LINE_GAP = "0.08em";
/** Width of the word-space span in "justified" mode. */
const SPACE_WIDTH = "0.18em";

/** Per-face glyph styling. Both faces are Chakra Petch — hero uses 700 for maximum weight. */
const FACE_CLASS: Record<"display" | "hero", string> = {
  display: "font-display font-bold tracking-[-0.01em]",
  hero: "font-hero font-bold tracking-[-0.01em]",
};

/**
 * Wordmark built from per-glyph spans.
 * Randomized glyph reveal (Pattern B variant) on the hero — letters fade in
 * one by one, shuffled, over ~5s; the footer renders the static ILHAM brand
 * mark in equal slots.
 */
export function GlyphWordmark({
  text = WORDMARK,
  animated = false,
  startAt = 0,
  layout = "slots",
  face = "display",
  className = "",
}: GlyphWordmarkProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!animated || !rootRef.current) return;
    setupGsap();
    runGlyphReveal(rootRef.current, startAt, reduced);
    return () => {
      // StrictMode double-mount: kill tweens created by the first run
      gsap.killTweensOf(rootRef.current?.querySelectorAll("[data-glyph-index]") ?? []);
    };
  }, [animated, startAt, reduced]);

  const stacked = layout === "stacked";
  const justified = layout === "justified" || stacked;

  // Global glyph indices across all words (spaces are skipped in stacked mode)
  let next = 0;
  const lines = text.split(" ").map((word) =>
    word.split("").map((char) => ({ char, index: next++ })),
  );

  // Animated glyphs render hidden so the first painted frame does not flash
  // the whole word before GSAP takes over (GSAP writes inline opacity, which
  // wins over this class).
  const glyphClass = `${
    justified ? "block shrink-0" : "flex-1 text-center"
  } text-white ${FACE_CLASS[face]}${animated ? " opacity-0" : ""}`;

  let content: ReactNode;
  if (stacked) {
    content = lines.map((glyphs, w) => (
      <div
        key={w}
        className="flex w-full items-baseline justify-between whitespace-nowrap"
      >
        {glyphs.map(({ char, index }) => (
          <span
            key={`${char}-${index}`}
            data-glyph-index={animated ? index : undefined}
            className={glyphClass}
          >
            {char}
          </span>
        ))}
      </div>
    ));
  } else {
    content = text.split("").map((char, i) =>
      char === " " ? (
        // Word space: fixed-width spacer so justified gaps stay even
        <span
          key={`space-${i}`}
          data-glyph-index={animated ? i : undefined}
          aria-hidden
          className="block shrink-0"
          style={{ width: SPACE_WIDTH }}
        />
      ) : (
        <span
          key={`${char}-${i}`}
          data-glyph-index={animated ? i : undefined}
          className={glyphClass}
        >
          {char}
        </span>
      ),
    );
  }

  return (
    <div
      ref={rootRef}
      aria-hidden={animated ? undefined : true}
      role={animated ? "img" : undefined}
      aria-label={animated ? `${text} wordmark` : undefined}
      className={`flex w-full select-none leading-none ${
        stacked ? "flex-col" : "items-baseline justify-between"
      } ${justified && !stacked ? "whitespace-nowrap" : ""} ${
        animated ? "" : "pointer-events-none"
      } ${className}`}
      style={stacked ? { gap: LINE_GAP } : undefined}
    >
      {content}
    </div>
  );
}
