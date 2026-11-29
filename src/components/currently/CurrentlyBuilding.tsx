import { Eyebrow } from "@/components/ui-bits/Eyebrow";

const TAGS = ["AI/ML", "Full-stack systems", "Interactive web", "Research"];

/**
 * 08 — Currently Building [ours].
 * Static tags + statement. No entrance animation.
 */
export function CurrentlyBuilding() {
  return (
    <section aria-label="Currently building" className="bg-void hairline-t">
      <div className="px-6 py-20 md:px-10 md:py-28">
        <Eyebrow index="07" label="Currently Building" />
        <div className="mt-10 flex flex-wrap gap-3">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="label-caps border border-hairline px-4 py-2 text-fog"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-14 max-w-[18ch] font-display text-[clamp(40px,7vw,110px)] font-semibold uppercase leading-[0.95] text-white">
          I’m currently turning software into experiences.
        </p>
      </div>
    </section>
  );
}
