import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projectHref, type Project } from "@/lib/projects";

interface WorkCardProps {
  project: Project;
}

/**
 * One card of the More Work grid. Scrolls in at 1.0x — no stagger.
 * Bordered CTA fills to #E5E5E5 with #000 text on hover (Pattern D).
 */
export function WorkCard({ project }: WorkCardProps) {
  return (
    <article className="flex flex-col bg-ink">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="label-caps text-dim">
          {project.number} — {project.category}
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold uppercase text-white">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">
          {project.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="label-caps border border-hairline px-3 py-1.5 text-dim">
              {t}
            </span>
          ))}
        </div>
        <a
          href={projectHref(project)}
          target="_blank"
          rel="noreferrer noopener"
          className="cta-frame mt-6 self-start px-5 py-2.5 label-caps"
        >
          View Project
          <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
        </a>
      </div>
    </article>
  );
}
