"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/projects";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const TYPE_TARGET = "Let’s build something";
const TYPE_SPEED_MS = 55;
const HUMANIZE_AMOUNT = 0.35;
const START_DELAY_MS = 250;
const BLINK_SPEED_MS = 520;

function humanizeDelay(ms: number, amount: number) {
  const jitter = (Math.random() * 2 - 1) * amount;
  return Math.max(16, Math.round(ms * (1 + jitter * 0.35)));
}

/**
 * Typewriter reveal adapted from Framer's Texttype (Hero preset):
 * types character-by-character with subtle humanized timing and a blinking
 * bar caret once scrolled into view, while keeping layout height/width stable.
 */
function TypeText({ text }: { text: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);
  const [caretOn, setCaretOn] = useState(true);

  useEffect(() => {
    if (reduced || !inView || count >= text.length) return;

    const delay =
      count === 0
        ? START_DELAY_MS
        : humanizeDelay(TYPE_SPEED_MS, HUMANIZE_AMOUNT);

    const timer = window.setTimeout(() => {
      setCount((c) => Math.min(text.length, c + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reduced, inView, count, text.length]);

  useEffect(() => {
    if (reduced) return;
    const interval = window.setInterval(() => {
      setCaretOn((prev) => !prev);
    }, BLINK_SPEED_MS);
    return () => window.clearInterval(interval);
  }, [reduced]);

  if (reduced) {
    return <span>{text}</span>;
  }

  return (
    <span ref={ref} className="relative inline-block">
      {/* Invisible sizer (including caret width) keeps wrapping & height stable */}
      <span aria-hidden className="invisible select-none">
        {text}
        <span className="ml-[2px] inline-block h-[0.9em] w-[3px]" />
      </span>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, count)}
        <span
          className="ml-[2px] inline-block h-[0.9em] w-[3px] translate-y-[0.06em] bg-current align-baseline"
          style={{ opacity: caretOn ? 1 : 0 }}
        />
      </span>
    </span>
  );
}

/**
 * 09 — Contact + statement.
 * Large statement + EMAIL ME mailto CTA with invert-fill hover.
 * No contact form initially (Section 9-12).
 */
export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="bg-void hairline-t">
      <div className="px-6 py-24 text-center md:px-10 md:py-36">
        <div className="flex justify-center">
          <Eyebrow index="09" label="Contact" />
        </div>
        <h2 className="mx-auto mt-10 max-w-[14ch] font-display text-[clamp(44px,8vw,130px)] font-semibold uppercase leading-[0.95] text-white">
          Have a project in mind?
          <span className="mt-4 block text-[clamp(24px,3.8vw,60px)] font-medium leading-[1.05]">
            <TypeText text={TYPE_TARGET} />
          </span>
        </h2>
        <a
          href={`mailto:${CONTACT.email}`}
          className="invert-fill mt-14 border border-hairline px-8 py-4 label-caps"
        >
          Email Me
          <ArrowUpRight
            size={14}
            strokeWidth={1.5}
            aria-hidden
            className="arrow-badge"
          />
        </a>
        <p className="label-caps mt-8 text-dim">{CONTACT.email}</p>
      </div>
    </section>
  );
}
