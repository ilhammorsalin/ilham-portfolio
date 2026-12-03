"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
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
const DESCRIPTION =
  "Ilham Morsalin — Computer Science student at BRAC University, focused on web development, interactive experiences, and AI/ML. Building real client work in production alongside side projects and game jams.";

const HEADLINE_WORDS = HEADLINE.split(" ");
const DESCRIPTION_WORDS = DESCRIPTION.split(" ");

const INITIAL_OPACITY = 0.15;

function RevealWord({
  word,
  index,
  total,
  windowStart,
  windowEnd,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  windowStart: number;
  windowEnd: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const span = (windowEnd - windowStart) / total;
  const start = windowStart + index * span;
  const end = start + span;
  const opacity = useTransform(progress, [start, end], [INITIAL_OPACITY, 1], {
    clamp: true,
  });

  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

/** Mirror scroll progress into a plain MotionValue so Motion uses JS updates instead of WAAPI ScrollTimeline (which resets opacity after the range ends). */
function useSyncedProgress(scroll: MotionValue<number>) {
  const value = useMotionValue(0);
  useMotionValueEvent(scroll, "change", (latest) => {
    value.set(latest);
  });
  return value;
}

export function Intro() {
  const reduced = usePrefersReducedMotion();
  const headlineRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: headlineScroll } = useScroll({
    target: headlineRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: descriptionScroll } = useScroll({
    target: descriptionRef,
    offset: ["start start", "end end"],
  });
  const headlineProgress = useSyncedProgress(headlineScroll);
  const descriptionProgress = useSyncedProgress(descriptionScroll);

  return (
    <section
      id="intro"
      aria-label="Intro statement"
      className="relative z-10 -mt-[40svh] bg-void hairline-t"
    >
      <div ref={headlineRef} style={{ height: reduced ? "auto" : "200vh" }}>
        <div
          className={
            reduced
              ? "px-6 pt-[calc(45vh+32px)] pb-24 md:px-10 md:pb-32"
              : "sticky top-0 flex h-svh flex-col justify-center px-6 md:px-10"
          }
        >
          <Eyebrow index="01" label="Intro" />
          <h2 className="mt-6 font-display text-[clamp(44px,8vw,150px)] font-semibold uppercase leading-[0.92] text-white">
            {HEADLINE_WORDS.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <RevealWord
                  word={word}
                  index={i}
                  total={HEADLINE_WORDS.length}
                  windowStart={0.05}
                  windowEnd={0.7}
                  progress={headlineProgress}
                  reduced={reduced}
                />
                {i < HEADLINE_WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
        </div>
      </div>

      <div ref={descriptionRef} style={{ height: reduced ? "auto" : "200vh" }}>
        <div
          className={
            reduced
              ? "px-6 pb-32 md:px-10"
              : "sticky top-0 flex h-svh flex-col justify-center px-6 md:px-10"
          }
        >
          <p className="text-left text-[clamp(22px,2.6vw,40px)] font-light leading-relaxed text-fog">
            {DESCRIPTION_WORDS.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <RevealWord
                  word={word}
                  index={i}
                  total={DESCRIPTION_WORDS.length}
                  windowStart={0.1}
                  windowEnd={0.8}
                  progress={descriptionProgress}
                  reduced={reduced}
                />
                {i < DESCRIPTION_WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
