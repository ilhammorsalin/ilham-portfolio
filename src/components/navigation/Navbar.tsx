"use client";

import { useEffect, useRef, useState } from "react";
import { Github, Mail, Menu } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { DUR, EASE } from "@/lib/animations/motionTokens";
import { scrollToSection } from "@/lib/lenis";
import { CONTACT } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { MenuOverlay } from "./MenuOverlay";

const LINKS: Array<{ label: string; hash: string }> = [
  { label: "Home", hash: "#home" },
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Contact", hash: "#contact" },
];

/**
 * Fixed 36px navigation. Fades in with the hero on load, never hides
 * and never changes height (Section 8).
 */
export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setupGsap();
    if (reduced) {
      gsap.set(navRef.current, { opacity: 1 });
      return;
    }
    // Load sequence: nav fades in with the hero canvas after the 1.0s black.
    gsap.set(navRef.current, { opacity: 0 });
    gsap.to(navRef.current, {
      opacity: 1,
      duration: DUR.navFade,
      ease: EASE.hover,
      delay: DUR.bootHold,
    });
  }, [reduced]);

  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(hash);
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        className="fixed top-0 left-0 right-0 z-50 flex h-9 items-center justify-between bg-void px-4 md:px-6"
      >
        <a
          href="#home"
          onClick={go("#home")}
          className="font-display text-[15px] font-bold tracking-[0.08em] text-white"
        >
          ILHAM<span className="text-fog">/</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.hash}
              href={l.hash}
              onClick={go(l.hash)}
              className="label-caps text-fog transition-colors duration-150 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <span className="h-3 w-px bg-hairline" aria-hidden />
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="text-fog transition-colors duration-150 hover:text-white"
          >
            <Github size={14} strokeWidth={1.5} aria-hidden />
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            aria-label="Send email"
            className="text-fog transition-colors duration-150 hover:text-white"
          >
            <Mail size={14} strokeWidth={1.5} aria-hidden />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="flex h-8 w-8 items-center justify-center text-white md:hidden"
        >
          <Menu size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </nav>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={go} />
    </>
  );
}
