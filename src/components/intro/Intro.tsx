import { Eyebrow } from "@/components/ui-bits/Eyebrow";

/**
 * 01 — Intro statement (inside About).
 * Large headline + short body. Full name appears here [ours].
 * No entrance animation — scrolls in at 1.0x (Section 8).
 */
export function Intro() {
  return (
    <section
      id="intro"
      aria-label="Intro statement"
      className="relative z-10 -mt-[40svh] bg-void hairline-t"
    >
      <div className="px-6 pt-[calc(45vh+32px)] pb-24 md:px-10 md:pb-32">
        <Eyebrow index="01" label="Intro" />
        <h2 className="mt-8 max-w-[16ch] font-display text-[clamp(44px,8vw,132px)] font-semibold uppercase leading-[0.95] text-white">
          Software, interactive experiences &amp; intelligent systems.
        </h2>
        <p className="mt-10 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
          Ilham Morsalin — Computer Science student at BRAC University, focused
          on web development, interactive experiences, and AI/ML. Building
          real client work in production alongside side projects and game
          jams.
        </p>
      </div>
    </section>
  );
}
