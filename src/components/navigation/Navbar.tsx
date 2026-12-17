"use client";

import Image from "next/image";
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

/** Glyphs a nav label shuffles through before it decrypts. */
const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/<>=";

/** Per-glyph resolve cadence: first glyph settles at 140ms, then every 45ms. */
const RESOLVE_START = 140;
const RESOLVE_STEP = 45;
const GLYPH_TICK = 55;

/**
 * Nav link with De_Crypt.exe's scramble-to-reveal: on hover/focus the label
 * shuffles random glyphs, then settles letter by letter left to right.
 */
function DecryptLink({
  label,
  hash,
  onClick,
  reduced,
}: {
  label: string;
  hash: string;
  onClick: (e: React.MouseEvent) => void;
  reduced: boolean;
}) {
  const [display, setDisplay] = useState(label);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  const decrypt = () => {
    if (reduced) return;
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    const target = label.toUpperCase();
    const startedAt = performance.now();
    const settleEnd = RESOLVE_START + (target.length - 1) * RESOLVE_STEP;

    const step = (now: number) => {
      const t = now - startedAt;
      let out = "";
      for (let i = 0; i < target.length; i++) {
        out +=
          t > RESOLVE_START + i * RESOLVE_STEP
            ? target[i]
            : SCRAMBLE[(Math.floor(now / GLYPH_TICK) + i * 7) % SCRAMBLE.length];
      }
      if (t < settleEnd + 40) {
        setDisplay(out);
        raf.current = requestAnimationFrame(step);
      } else {
        setDisplay(label);
        raf.current = null;
      }
    };
    raf.current = requestAnimationFrame(step);
  };

  return (
    <a
      href={hash}
      onClick={onClick}
      onPointerEnter={decrypt}
      onFocus={decrypt}
      aria-label={label}
      className="label-caps inline-block text-[11px] text-fog transition-colors duration-150 hover:text-white md:text-[12px]"
    >
      <span aria-hidden>{display}</span>
    </a>
  );
}

/**
 * Fixed 44px navigation. Fades in with the hero on load, never hides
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
    // Load sequence: nav fades in with the hero canvas, no boot hold.
    gsap.set(navRef.current, { opacity: 0 });
    gsap.to(navRef.current, {
      opacity: 1,
      duration: DUR.navFade,
      ease: EASE.hover,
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
        className="fixed top-0 left-0 right-0 z-50 flex h-11 items-center justify-between bg-void px-4 md:px-6"
      >
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center text-white md:hidden"
        >
          <Menu size={20} strokeWidth={1.5} aria-hidden />
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <DecryptLink
              key={l.hash}
              label={l.label}
              hash={l.hash}
              onClick={go(l.hash)}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Center mark: the site favicon (src/app/icon.png, served at
            /icon.png) instead of the ILHAM wordmark. White-on-transparent, so
            it reads on the void nav; unoptimized because it is a 150px, ~1KB
            icon that only ever renders at 18px. */}
        <a
          href="#home"
          onClick={go("#home")}
          aria-label="Ilham Morsalin — home"
          className="logo-mark absolute left-1/2 -translate-x-1/2 text-white"
        >
          <Image
            src="/icon.png"
            alt=""
            width={150}
            height={150}
            unoptimized
            priority
            className="block h-[22px] w-[22px]"
          />
          <span aria-hidden className="logo-red" />
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="text-fog transition-colors duration-150 hover:text-white"
          >
            <Github size={16} strokeWidth={1.5} aria-hidden />
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            aria-label="Send email"
            className="text-fog transition-colors duration-150 hover:text-white"
          >
            <Mail size={16} strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </nav>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={go} />
    </>
  );
}
