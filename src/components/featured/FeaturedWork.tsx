import { featuredProjects, gridProjects } from "@/lib/projects";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { FeaturedCard } from "./FeaturedCard";
import { WorkCard } from "@/components/workgrid/WorkCard";

/**
 * 04 — Projects.
 * All projects combined in one unified section:
 * - Client productions showcased as signature full-bleed expanding cards (Pattern C).
 * - Focused utilities, AI tools, and game jam builds in a structured 3-column archive grid.
 */
export function FeaturedWork() {
  return (
    <section id="work" aria-label="Projects" className="bg-void hairline-t">
      {/* Section Header */}
      <div className="px-6 pt-20 md:px-10 md:pt-28">
        <Eyebrow index="04" label="Projects" />
        <h2 className="mt-8 font-display text-[clamp(44px,8vw,132px)] font-semibold uppercase leading-[0.95] text-white">
          All Projects
        </h2>
        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
          Client productions, interactive 3D experiments, AI systems, and game jam builds — shipped to production and verified.
        </p>
      </div>

      {/* Featured Client Projects */}
      <div className="mt-14 flex flex-col gap-24 md:mt-20 md:gap-36">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.number} project={p} priority={i === 0} />
        ))}
      </div>

      {/* Archive / More Work Bridge */}
      <div className="mx-6 mt-24 mb-10 border-t border-hairline pt-12 md:mx-10 md:mt-36 md:mb-14 md:pt-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="label-caps italic text-fog">Archive &amp; Side Projects</p>
            <h3 className="mt-2 font-display text-3xl font-semibold uppercase text-white md:text-4xl">
              More Projects
            </h3>
          </div>
          <p className="max-w-md text-sm text-dim">
            Focus utilities, AI-driven applications, and game jam builds.
          </p>
        </div>
      </div>

      {/* 3-Column Project Grid */}
      <div className="mx-6 mb-24 grid gap-6 md:mx-10 md:mb-36 md:grid-cols-3">
        {gridProjects.map((p) => (
          <WorkCard key={p.number} project={p} />
        ))}
      </div>
    </section>
  );
}
