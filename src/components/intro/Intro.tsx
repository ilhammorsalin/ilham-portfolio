"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * 01 — Intro statement.
 *
 * Adapted from Framer's Text_Scroll component (framer.com/m/Text-Scroll-Njlj):
 * a sticky stage whose height is a scroll runway, with each word's opacity
 * mapped to its slice of that runway. Words resolve one after another as you
 * scroll, and the next section cannot arrive until the last word has landed —
 * the stage stays pinned from the moment the section reaches the top of the
 * viewport until its own bottom edge does.
 *
 * Deliberate deviations from the original:
 * - Word-level only (no letters/lines mode), left aligned, no ghost layer.
 * - The reveal is the pin itself, not a wheel lock: scrolling still advances
 *   the scrollbar, but nothing on screen moves except the text until it has
 *   finished. A true input lock would deadlock a scroll-driven reveal and
 *   break touch/keyboard scrolling.
 * - Reduced motion collapses the runway and renders the copy at full opacity.
 */

const HEADLINE = "Software, interactive experiences & intelligent systems.";

const WORDS = HEADLINE.split(" ");

function RevealWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function Intro() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Body copy lands once the headline is nearly resolved.
  const bioOpacity = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Intro statement"
      className="relative z-10 -mt-[40svh] bg-void hairline-t"
    >
      <div style={{ height: reduced ? "auto" : "200vh" }}>
        <div
          className={
            reduced
              ? "px-6 pt-[calc(45vh+32px)] pb-24 md:px-10 md:pb-32"
              : "sticky top-0 flex h-svh flex-col justify-end px-6 pb-[8vh] pt-[34vh] md:px-10"
          }
        >
          <Eyebrow index="01" label="Intro" />
          <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(38px,5.6vw,96px)] font-semibold uppercase leading-[0.95] text-white">
            {WORDS.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <RevealWord
                  word={word}
                  index={i}
                  total={WORDS.length}
                  progress={scrollYProgress}
                  reduced={reduced}
                />
                {i < WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          <motion.p
            style={{ opacity: reduced ? 1 : bioOpacity }}
            className="mt-8 max-w-xl text-sm font-light leading-relaxed text-fog md:text-base"
          >
            Ilham Morsalin — Computer Science student at BRAC University,
            focused on web development, interactive experiences, and AI/ML.
            Building real client work in production alongside side projects and
            game jams.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
