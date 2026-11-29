import { Eyebrow } from "@/components/ui-bits/Eyebrow";

/**
 * 07 — Journey (date rows).
 * Large date-numeral rows separated by hairlines, scrolled in at 1.0x with
 * no stagger. Row hover uses Pattern D: full invert to white bg / black
 * text with an arrow badge appearing (CSS only).
 * Years follow the DESIGN.md Section 9-07 draft, factual per the resume.
 */
const ROWS = [
  {
    year: "2024",
    title: "BRAC University",
    detail:
      "Began the BSc in Computer Science after completing Science at Cantonment English School & College, Chattogram.",
  },
  {
    year: "2025",
    title: "First major projects",
    detail:
      "Shipped Ayoto, Ritorshi, Focus Ritual, Digital Fridge and Bidroher Prohor — client work, a focus tool and a game-jam build.",
  },
  {
    year: "2026",
    title: "Client work, AI/ML & 3D",
    detail:
      "Real client redesigns running in production, expanding into AI/ML and interactive 3D on the web.",
  },
  {
    year: "2027",
    title: "BSc expected",
    detail: "Completing the Computer Science degree at BRAC University.",
  },
];

export function JourneyRows() {
  return (
    <section aria-label="Journey" className="bg-void hairline-t">
      <div className="px-6 py-20 md:px-10 md:py-28">
        <Eyebrow index="06" label="Journey" />
      </div>
      <ul>
        {ROWS.map((row) => (
          <li key={row.year} className="journey-row group hairline-t">
            <div className="grid items-center gap-4 px-6 py-10 transition-colors duration-150 group-hover:bg-white md:grid-cols-[auto_1fr_auto] md:px-10 md:py-14">
              <span className="font-display text-7xl font-bold leading-none text-white transition-colors duration-150 group-hover:text-black md:text-9xl">
                {row.year}
              </span>
              <div className="md:pr-10">
                <h3 className="font-display text-2xl font-semibold uppercase text-white transition-colors duration-150 group-hover:text-black md:text-3xl">
                  {row.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-fog transition-colors duration-150 group-hover:text-black/70 md:text-base">
                  {row.detail}
                </p>
              </div>
              <span
                aria-hidden
                className="hidden h-12 w-12 items-center justify-center border border-hairline text-white opacity-0 transition-opacity duration-150 group-hover:border-black/30 group-hover:text-black group-hover:opacity-100 md:flex"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
