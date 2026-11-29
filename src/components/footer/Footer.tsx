"use client";

import { ArrowUpRight } from "lucide-react";
import { CONTACT, projects } from "@/lib/projects";
import { scrollToSection } from "@/lib/lenis";
import { GlyphWordmark } from "@/components/hero/GlyphWordmark";

const NAV: Array<{ label: string; hash: string }> = [
  { label: "Home", hash: "#home" },
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Contact", hash: "#contact" },
];

/**
 * Footer — huge ILHAM wordmark (~100vw), 4-column link grid, © 2026.
 * All scroll in at 1.0x, no entrance animation.
 */
export function Footer() {
  return (
    <footer aria-label="Footer" className="bg-void hairline-t">
      {/* Giant wordmark */}
      <div className="px-2 pt-16 md:pt-24" aria-hidden>
        <div className="w-full" style={{ fontSize: "min(26vh, 20vw)" }}>
          <GlyphWordmark />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 px-6 pb-14 pt-16 md:grid-cols-4 md:px-10 md:pt-24">
        <div>
          <p className="label-caps text-dim">Navigate</p>
          <ul className="mt-5 flex flex-col gap-3">
            {NAV.map((l) => (
              <li key={l.hash}>
                <a
                  href={l.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(l.hash);
                  }}
                  className="label-caps text-fog transition-colors duration-150 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-dim">Projects</p>
          <ul className="mt-5 flex flex-col gap-3">
            {projects.map((p) => (
              <li key={p.number}>
                <a
                  href={p.liveUrl ?? p.githubUrl ?? CONTACT.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label-caps text-fog transition-colors duration-150 hover:text-white"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-dim">Connect</p>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="label-caps text-fog transition-colors duration-150 hover:text-white"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer noopener"
                className="label-caps text-fog transition-colors duration-150 hover:text-white"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={CONTACT.resume}
                target="_blank"
                rel="noreferrer noopener"
                className="label-caps inline-flex items-center gap-1.5 text-fog transition-colors duration-150 hover:text-white"
              >
                Resume (PDF)
                <ArrowUpRight size={10} strokeWidth={1.5} aria-hidden />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="label-caps text-dim">Status</p>
          <ul className="mt-5 flex flex-col gap-3 text-fog">
            <li className="label-caps">Bangladesh · GMT+6</li>
            <li className="label-caps">BSc CS 2024–2027 · BRAC University</li>
            <li className="label-caps">Open to internships &amp; client work</li>
          </ul>
        </div>
      </div>

      <div className="hairline-t flex flex-col items-start justify-between gap-2 px-6 py-6 md:flex-row md:items-center md:px-10">
        <p className="label-caps text-dim">© 2026 Ilham Morsalin</p>
        <p className="label-caps text-dim">
          Designed &amp; built with Next.js, GSAP and Lenis
        </p>
      </div>
    </footer>
  );
}
