import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { ProjectsShowcase } from "./ProjectsShowcase";

/**
 * 04 — Projects.
 * Header band, then the CHARACTERS-style showcase (references/characters-gemini.md):
 * a 50/50 portrait + editorial stage over a thumbnail dock that swipes the
 * selected project into the far-left slot. All five projects live in it.
 */
export function FeaturedWork() {
  return (
    <section id="work" aria-label="Projects" className="bg-void hairline-t">
      {/* Header band — centered title bounded by 1px rules */}
      <div className="border-b border-white/15 px-6 pb-10 pt-20 text-center md:pb-14 md:pt-28">
        <div className="flex justify-center">
          <Eyebrow index="04" label="Projects" />
        </div>
        <h2 className="mt-8 font-display text-[clamp(44px,8vw,132px)] font-semibold uppercase leading-[0.95] text-white">
          All Projects
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
          Client productions, interactive 3D experiments, AI systems, and game jam builds — shipped to production and verified.
        </p>
      </div>

      <ProjectsShowcase />
    </section>
  );
}
