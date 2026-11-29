import { Eyebrow } from "@/components/ui-bits/Eyebrow";

const ROWS: Array<{ label: string; items: string }> = [
  { label: "Languages", items: "Java · JavaScript · Python · HTML · CSS" },
  { label: "Frameworks", items: "React · Next.js · Node.js · Express · Tailwind" },
  { label: "Tools", items: "Figma · GitHub · Vercel · VS Code" },
];

/**
 * 06 — Toolkit [ours].
 * Static hairline-separated rows in large type. No entrance animation,
 * no skill bars (Section 9-06).
 */
export function Toolkit() {
  return (
    <section aria-label="Toolkit" className="bg-void hairline-t">
      <div className="px-6 py-20 md:px-10 md:py-28">
        <Eyebrow index="05" label="Toolkit" />
        <ul className="mt-12">
          {ROWS.map((row) => (
            <li
              key={row.label}
              className="hairline-t flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:justify-between md:py-10"
            >
              <span className="label-caps text-dim">{row.label}</span>
              <span className="font-display text-3xl font-medium text-white md:text-5xl">
                {row.items}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
