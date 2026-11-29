"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { swapSlide, type SlideDirection } from "@/lib/animations/slideSwap";
import { EASE } from "@/lib/animations/motionTokens";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Capability {
  key: string;
  label: string;
  meta: string;
  description: string;
  image: string;
}

const CAPABILITIES: Capability[] = [
  {
    key: "web",
    label: "Web Experiences",
    meta: "Next.js · React · Tailwind",
    description:
      "Full front-ends and real client sites — Ayoto and Ritorshi — built with Next.js and Tailwind: mega-menus, dynamic collection routes, hover image cycling and colour swatches.",
    image: "/images/cap-web.jpg",
  },
  {
    key: "3d",
    label: "Interactive / 3D",
    meta: "Three.js · R3F · Godot",
    description:
      "Interactive furniture sections, WebGL scenes and a 2D platformer shipped for a game jam — software that responds to input and moves.",
    image: "/images/cap-3d.jpg",
  },
  {
    key: "aiml",
    label: "AI / ML",
    meta: "Python · Node.js · Express",
    description:
      "Digital Fridge turns the ingredients you already have into recipes through an AI pipeline on an Express.js API. Expanding into applied machine learning.",
    image: "/images/cap-aiml.jpg",
  },
  {
    key: "systems",
    label: "Software Systems",
    meta: "Java · JavaScript · Git",
    description:
      "Full-stack systems from API to interface — Express services, Node tooling and version-controlled teamwork on GitHub and Discord.",
    image: "/images/cap-systems.jpg",
  },
];

/**
 * 02 — About (Combined Section 2 & 3).
 * Unifies the editorial About banner (Pattern H parallax text drift) and the
 * interactive "What I Build" capability showcase into a single cohesive section.
 */
export function AboutSection() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerTextRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef(0);
  const busyRef = useRef(false);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  // Pattern H — banner text parallax drift on scroll (desktop only)
  useEffect(() => {
    setupGsap();
    if (reduced || !bannerRef.current || !bannerTextRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tween = gsap.fromTo(
        bannerTextRef.current,
        { y: 0 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, [reduced]);

  // Pattern E — capability slide swap
  const select = useCallback(
    (index: number) => {
      if (index === prevRef.current) return;
      const frame = frameRef.current;
      if (!frame) return;
      setupGsap();

      const dir: SlideDirection = index > prevRef.current ? 1 : -1;
      const incoming = frame.querySelector<HTMLElement>(
        `[data-panel="${index}"]`
      );
      const outgoing = frame.querySelector<HTMLElement>(
        `[data-panel="${prevRef.current}"]`
      );
      if (incoming && outgoing) {
        busyRef.current = true;
        swapSlide(incoming, outgoing, dir, reduced);
        window.setTimeout(() => {
          busyRef.current = false;
        }, 460);
      }
      prevRef.current = index;
      setActive(index);
    },
    [reduced]
  );

  const step = useCallback(
    (delta: 1 | -1) => {
      const next = (prevRef.current + delta + CAPABILITIES.length) % CAPABILITIES.length;
      select(next);
    },
    [select]
  );

  const cap = CAPABILITIES[active];

  return (
    <section id="about" aria-label="About" className="bg-void hairline-t">
      {/* 1. About Banner Block with Pattern H parallax drift */}
      <div
        ref={bannerRef}
        className="relative h-[78vh] min-h-[480px] w-full overflow-hidden"
      >
        <Image
          src="/images/about-banner.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-black/45"
        />
        <div
          ref={bannerTextRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <Eyebrow index="02" label="About" />
          <h2 className="mt-4 font-display text-[clamp(56px,10vw,160px)] font-semibold uppercase leading-none text-white">
            About
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
            Computer Science at BRAC University. Real client work already in
            production — from a luxury furniture redesign to a 3D artist
            portfolio — plus focus tools, AI recipes and a game-jam build.
          </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer noopener"
            className="invert-fill mt-10 border border-hairline px-6 py-3 label-caps"
          >
            [ More About Me ]
            <ArrowUpRight
              size={13}
              strokeWidth={1.5}
              aria-hidden
              className="arrow-badge"
            />
          </a>
        </div>
      </div>

      {/* 2. What I Build (Capabilities) Block */}
      <div className="border-t border-hairline">
        <div className="px-6 pt-20 md:px-10 md:pt-28">
          <p className="label-caps italic text-fog">Capabilities</p>
          <h3 className="mt-4 font-display text-[clamp(44px,7vw,112px)] font-semibold uppercase leading-none text-white">
            What I Build
          </h3>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
            Four core capabilities developed through coursework, client
            commissions, and independent builds.
          </p>
        </div>

        {/* Full-bleed visual panel — spans 100vw */}
        <div className="relative mt-12 w-full md:mt-16">
          <div
            ref={frameRef}
            className="relative h-[68vh] min-h-[440px] w-full overflow-hidden bg-ink md:h-[78vh]"
          >
            {CAPABILITIES.map((c, i) => (
              <div
                key={c.key}
                data-panel={i}
                className="absolute inset-0"
                style={{ visibility: i === 0 ? "visible" : "hidden" }}
              >
                <Image
                  src={c.image}
                  alt={`${c.label} — capability visual`}
                  width={768}
                  height={1344}
                  sizes="100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            ))}

            {/* Legibility scrim for centered text */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-black/55"
            />

            {/* Centered capability info */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center md:px-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cap.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE.framerHover }}
                  className="flex flex-col items-center"
                >
                  <h4 className="font-display text-[clamp(40px,6vw,88px)] font-semibold uppercase leading-none text-white">
                    {cap.label}
                  </h4>
                  <p className="label-caps mt-4 italic text-fog">{cap.meta}</p>
                  <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
                    {cap.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next controls */}
              <div className="mt-9 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous capability"
                  className="flex h-11 w-11 items-center justify-center border border-hairline text-white transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next capability"
                  className="flex h-11 w-11 items-center justify-center border border-hairline text-white transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                </button>
                <span className="label-caps ml-3 text-fog" aria-live="polite">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(CAPABILITIES.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Segmented indicator pinned to bottom edge */}
            <div
              className="absolute inset-x-0 bottom-0 z-10 flex gap-2 px-6 pb-5 md:px-10"
              aria-hidden
            >
              {CAPABILITIES.map((c, i) => (
                <span
                  key={c.key}
                  className="h-[2px] flex-1 transition-colors duration-200"
                  style={{
                    background:
                      i === active ? "#ffffff" : "rgba(255,255,255,0.25)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="px-6 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {CAPABILITIES.map((c, i) => (
              <button
                key={c.key}
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === active}
                className="group text-left"
              >
                <span
                  className="block overflow-hidden border-2 transition-colors duration-200"
                  style={{
                    borderColor:
                      i === active ? "#ffffff" : "rgba(255,255,255,0.15)",
                  }}
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={c.image}
                      alt=""
                      width={768}
                      height={1344}
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-100"
                      style={{ opacity: i === active ? 1 : 0.55 }}
                    />
                  </span>
                </span>
                <span
                  className="label-caps mt-3 block"
                  style={{ color: i === active ? "#ffffff" : "#929292" }}
                >
                  {c.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
