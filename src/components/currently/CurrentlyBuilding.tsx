import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { TextTunnel } from "@/components/ui-bits/TextTunnel";

const TAGS = ["AI/ML", "Full-stack systems", "Interactive web", "Research"];

/**
 * 08 — Currently Building [ours].
 * Static tags + statement. No entrance animation.
 */
export function CurrentlyBuilding() {
  return (
    <section aria-label="Currently building" className="bg-void hairline-t">
      <div className="px-6 py-20 md:px-10 md:py-28">
        <Eyebrow index="07" label="Statement" />
        <div className="mt-10 flex flex-wrap gap-3"></div>
        <TextTunnel
          className="mt-10 h-[60svh] min-h-[360px] w-full text-center font-display text-[clamp(32px,6vw,100px)] font-semibold uppercase leading-[1.1] text-white md:h-[70svh]"
          text={"I\nturn\nsoftware\ninto\nexperience"}
        />
      </div>
    </section>
  );
}
