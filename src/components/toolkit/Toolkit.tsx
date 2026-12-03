import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { InfinityList } from "./InfinityList";

const ITEMS = [
  "Java",
  "JavaScript",
  "Python",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Tailwind",
  "Figma",
  "GitHub",
  "Vercel",
  "VS Code",
];

/**
 * 06 — Toolkit [ours].
 * One combined list (languages, frameworks, tools) rendered as the infinite
 * curved text wheel from Framer's InfinityText component. The wheel is
 * decorative and aria-hidden, so the list itself ships as an sr-only <ul>.
 */
export function Toolkit() {
  return (
    <section aria-label="Toolkit" className="bg-void hairline-t">
      <div className="px-6 py-24 md:px-10 md:py-36 lg:py-44">
        <div className="flex items-center justify-between gap-4">
          <Eyebrow index="05" label="Toolkit" />
          <p className="label-caps text-dim">Drag to move the text</p>
        </div>
        <div className="mt-12 md:mt-20">
          <InfinityList items={ITEMS} />
        </div>
        <ul className="sr-only">
          {ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
