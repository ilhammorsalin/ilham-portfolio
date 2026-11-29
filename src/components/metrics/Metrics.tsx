"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { createOdometerTrigger } from "@/lib/animations/odometer";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Odometer } from "./Odometer";

/**
 * 09 — Metrics.
 * Verified numbers straight from the resume (DESIGN.md Section 12):
 * 500+ Ayoto recurring customers, 75% Ritorshi scroll depth,
 * 20 Focus Ritual monthly users, 5 projects shipped.
 * Digits roll once on viewport entry (Pattern F).
 */
const STATS: Array<{ value: number; suffix: string; label: string }> = [
  { value: 500, suffix: "+", label: "New recurring customers — Ayoto" },
  { value: 75, suffix: "%", label: "Average scroll depth — Ritorshi" },
  { value: 20, suffix: "", label: "Monthly users — Focus Ritual" },
  { value: 5, suffix: "", label: "Projects shipped" },
];

export function Metrics() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setupGsap();
    if (!rowRef.current) return;
    const cleanup = createOdometerTrigger(rowRef.current, () => setPlay(true), reduced);
    return cleanup;
  }, [reduced]);

  return (
    <section aria-label="Metrics" className="bg-void hairline-t">
      <div className="px-6 pt-20 md:px-10 md:pt-28">
        <Eyebrow index="08" label="Metrics" />
      </div>
      <div
        ref={rowRef}
        className="mx-6 mt-12 mb-20 grid grid-cols-2 border border-hairline md:mx-10 md:mb-28 lg:grid-cols-4"
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="flex flex-col gap-4 border-hairline p-6 md:p-8 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 lg:[&:nth-child(n)]:border-t-0 [&:nth-child(2)]:border-l lg:[&:nth-child(2)]:border-l lg:[&:nth-child(4)]:border-l lg:[&:not(:first-child)]:border-l"
          >
            <div className="font-display text-6xl font-bold md:text-7xl">
              <Odometer
                value={stat.value}
                suffix={stat.suffix}
                play={play}
                reduced={reduced}
              />
            </div>
            <p className="label-caps text-fog">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
