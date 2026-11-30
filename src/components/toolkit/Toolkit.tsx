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
      <div className="px-6 py-20 md:px-10 md:py-28">
        <Eyebrow index="05" label="Toolkit" />
        <div className="mt-10 md:mt-14">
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
