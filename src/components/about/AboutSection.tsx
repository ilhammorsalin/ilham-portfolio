"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { getLenis } from "@/lib/lenis";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Slide {
  key: string;
  eyebrowIndex: string;
  eyebrowLabel: string;
  title: string;
  meta?: string;
  body: string;
  image: string;
  cta?: { href: string; label: string };
}

/**
 * 02 — About / What I Build, told as one scroll-driven story.
 * Ported from references/gpt1.html: five stacked slides pinned in place
 * while the scroll wipes each one upward from the bottom edge. The text of
 * every slide stays locked to the exact center; only the artwork and its
 * dark scrim move. Each incoming slide's copy appears through a randomized
 * per-character terminal flicker.
 */
const SLIDES: Slide[] = [
  {
    key: "about",
    eyebrowIndex: "02",
    eyebrowLabel: "About",
    title: "About",
    body: "Computer Science at BRAC University. Real client work already in production — from a luxury furniture redesign to a 3D artist portfolio — plus focus tools, AI recipes and a game-jam build.",
    image: "/images/about-banner.jpg",
    cta: { href: "/resume.pdf", label: "[ More About Me ]" },
  },
  {
    key: "web",
    eyebrowIndex: "03",
    eyebrowLabel: "What I Build",
    title: "Web Experiences",
    meta: "Next.js · React · Tailwind",
    body: "Full front-ends and real client sites — Ayoto and Ritorshi — built with Next.js and Tailwind: mega-menus, dynamic collection routes, hover image cycling and colour swatches.",
    image: "/images/cap-web.jpg",
  },
  {
    key: "3d",
    eyebrowIndex: "03",
    eyebrowLabel: "What I Build",
    title: "Interactive / 3D",
    meta: "Three.js · R3F · Godot",
    body: "Interactive furniture sections, WebGL scenes and a 2D platformer shipped for a game jam — software that responds to input and moves.",
    image: "/images/cap-3d.jpg",
  },
  {
    key: "aiml",
    eyebrowIndex: "03",
    eyebrowLabel: "What I Build",
    title: "AI / ML",
    meta: "Python · Node.js · Express",
    body: "Digital Fridge turns the ingredients you already have into recipes through an AI pipeline on an Express.js API. Expanding into applied machine learning.",
    image: "/images/cap-aiml.jpg",
  },
  {
    key: "systems",
    eyebrowIndex: "03",
    eyebrowLabel: "What I Build",
    title: "Software Systems",
    meta: "Java · JavaScript · Git",
    body: "Full-stack systems from API to interface — Express services, Node tooling and version-controlled teamwork on GitHub and Discord.",
    image: "/images/cap-systems.jpg",
  },
];

/** Scroll progress at which each slide starts wiping up, and how long it takes. */
const ENTER_START = [0, 0.16, 0.34, 0.52, 0.7];
const ENTER_SPAN = 0.16;
const TOTAL = SLIDES.length;

/* Dark layer over each slide image so the copy stays legible. Heavier in the
   middle band, where the body text sits over the brightest part of the art. */
const SCRIM =
  "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.55) 42%, rgba(0,0,0,0.85) 100%)";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Splits copy into inline character spans so GSAP can flicker them. */
function FlickerChars({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\s+)/)
        .filter(Boolean)
        .map((chunk, chunkIndex) =>
          /^\s+$/.test(chunk) ? (
            <span key={chunkIndex} className="char">
              {"\u00A0"}
            </span>
          ) : (
            <span key={chunkIndex} className="inline-block">
              {[...chunk].map((char, charIndex) => (
                <span key={charIndex} className="char">
                  {char}
                </span>
              ))}
            </span>
          )
        )}
    </>
  );
}

export function AboutSection() {
  const reduced = usePrefersReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const artRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrimRefs = useRef<Array<HTMLDivElement | null>>([]);
  const contentRefs = useRef<Array<HTMLDivElement | null>>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    setupGsap();
    const pin = pinRef.current;
    if (!pin) return;

    let last = 0;
    let hudShown = false;

    const flicker = (root: HTMLElement | null) => {
      if (!root) return;
      const titleChars = root.querySelectorAll(".slide-title .char");
      const bodyChars = root.querySelectorAll(".slide-body .char, .slide-meta .char");
      const fades = root.querySelectorAll<HTMLElement>("[data-slide-fade]");
      const chars = [...titleChars, ...bodyChars];

      gsap.killTweensOf([...chars, ...fades]);
      gsap.set(chars, { opacity: 0 });
      gsap.set(fades, { autoAlpha: 0 });

      gsap.to(titleChars, {
        opacity: 1,
        duration: 0.35,
        stagger: { each: 0.03, from: "random" },
        ease: "steps(2)",
        overwrite: true,
      });
      gsap.to(bodyChars, {
        opacity: 1,
        duration: 0.55,
        delay: 0.15,
        stagger: { amount: 0.45, from: "random" },
        ease: "steps(2)",
        overwrite: true,
      });
      gsap.to(fades, {
        autoAlpha: 1,
        duration: 0.4,
        delay: 0.5,
        overwrite: true,
      });
    };

    const exitFlicker = (root: HTMLElement | null) => {
      if (!root) return;
      const chars = root.querySelectorAll(".char");
      const fades = root.querySelectorAll<HTMLElement>("[data-slide-fade]");
      gsap.to(chars, {
        opacity: 0,
        duration: 0.35,
        stagger: { amount: 0.15, from: "random" },
        ease: "steps(2)",
        overwrite: true,
      });
      gsap.to(fades, { autoAlpha: 0, duration: 0.3, overwrite: true });
    };

    const apply = (progress: number) => {
      SLIDES.forEach((_, index) => {
        const local =
          index === 0
            ? 1
            : Math.min(
                1,
                Math.max(0, (progress - ENTER_START[index]) / ENTER_SPAN)
              );
        const y = (1 - local) * 100;
        const art = artRefs.current[index];
        const scrim = scrimRefs.current[index];
        if (art) art.style.transform = `translateY(${y}%) scale(1.03)`;
        if (scrim) scrim.style.transform = `translateY(${y}%)`;
      });

      if (barRef.current) barRef.current.style.width = `${progress * 100}%`;

      let next = 0;
      for (let i = 1; i < TOTAL; i += 1) {
        if (progress >= ENTER_START[i] + ENTER_SPAN * 0.55) next = i;
      }
      if (next !== last) {
        exitFlicker(contentRefs.current[last]);
        flicker(contentRefs.current[next]);
        last = next;
        setActive(next);
      }

      const show = progress > 0.01;
      if (show !== hudShown) {
        hudShown = show;
        if (hudRef.current) {
          gsap.to(hudRef.current, {
            autoAlpha: show ? 1 : 0,
            duration: 0.3,
            overwrite: true,
          });
        }
      }
    };

    const st = ScrollTrigger.create({
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });

    const intro = ScrollTrigger.create({
      trigger: pin,
      start: "top 70%",
      once: true,
      onEnter: () => flicker(contentRefs.current[0]),
    });

    apply(st.progress);

    // Direct loads that land inside the stage: reveal the current slide now.
    const rect = pin.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.7 && rect.bottom > 0) {
      flicker(contentRefs.current[last]);
    }

    return () => {
      intro.kill();
      st.kill();
      contentRefs.current.forEach((root) => {
        if (!root) return;
        gsap.killTweensOf(root.querySelectorAll(".char"));
        gsap.killTweensOf(root.querySelectorAll("[data-slide-fade]"));
      });
    };
  }, [reduced]);

  const skipToEnd = () => {
    const pin = pinRef.current;
    if (!pin) return;
    const target =
      pin.getBoundingClientRect().top +
      window.scrollY +
      pin.offsetHeight -
      window.innerHeight;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  // Reduced motion: no pin, no wipe — the same five slides in plain flow.
  if (reduced) {
    return (
      <section id="about" aria-label="About" className="bg-void hairline-t">
        {SLIDES.map((slide) => (
          <article
            key={slide.key}
            className="relative flex min-h-[70svh] items-center justify-center overflow-hidden border-b border-hairline px-6 py-24 text-center md:px-10"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-40"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: SCRIM }}
            />
            <div className="relative z-10 flex max-w-2xl flex-col items-center">
              <Eyebrow index={slide.eyebrowIndex} label={slide.eyebrowLabel} />
              <h2 className="mt-5 font-display text-[clamp(40px,7vw,96px)] font-semibold uppercase leading-none text-white">
                {slide.title}
              </h2>
              {slide.meta && (
                <p className="label-caps mt-4 italic text-fog">{slide.meta}</p>
              )}
              <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-fog md:text-lg">
                {slide.body}
              </p>
              {slide.cta && (
                <a
                  href={slide.cta.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="invert-fill mt-9 border border-hairline px-6 py-3 label-caps"
                >
                  {slide.cta.label}
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.5}
                    aria-hidden
                    className="arrow-badge"
                  />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section id="about" aria-label="About" className="relative bg-void hairline-t">
      <div ref={pinRef} className="relative h-[600vh]">
        <div className="sticky top-0 h-svh w-full overflow-hidden bg-void">
          {SLIDES.map((slide, index) => (
            <article
              key={slide.key}
              aria-hidden={index !== active}
              className="absolute inset-0"
              style={{ zIndex: index + 1 }}
            >
              <div
                ref={(el) => {
                  artRefs.current[index] = el;
                }}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: `translateY(${index === 0 ? 0 : 100}%) scale(1.03)`,
                  filter: "contrast(1.12)",
                }}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover opacity-90"
                />
              </div>

              <div
                ref={(el) => {
                  scrimRefs.current[index] = el;
                }}
                aria-hidden
                className="absolute inset-0 will-change-transform"
                style={{
                  background: SCRIM,
                  transform: `translateY(${index === 0 ? 0 : 100}%)`,
                }}
              />

              <div
                ref={(el) => {
                  contentRefs.current[index] = el;
                }}
                className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-24 pt-20 text-center md:px-10 ${
                  index === active ? "" : "pointer-events-none"
                }`}
              >
                <div data-slide-fade className="invisible opacity-0">
                  <Eyebrow index={slide.eyebrowIndex} label={slide.eyebrowLabel} />
                </div>

                <h2 className="slide-title mt-5 font-display text-[clamp(40px,6vw,88px)] font-semibold uppercase leading-none text-white">
                  <span className="sr-only">{slide.title}</span>
                  <span aria-hidden>
                    <FlickerChars text={slide.title} />
                  </span>
                </h2>

                {slide.meta && (
                  <p className="slide-meta label-caps mt-4 italic text-fog">
                    <span className="sr-only">{slide.meta}</span>
                    <span aria-hidden>
                      <FlickerChars text={slide.meta} />
                    </span>
                  </p>
                )}

                <p className="slide-body mt-6 max-w-xl text-base font-medium leading-relaxed text-fog md:text-lg">
                  <span className="sr-only">{slide.body}</span>
                  <span aria-hidden>
                    <FlickerChars text={slide.body} />
                  </span>
                </p>

                {slide.cta && (
                  <a
                    data-slide-fade
                    href={slide.cta.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="invert-fill invisible mt-9 border border-hairline px-6 py-3 opacity-0 label-caps"
                  >
                    {slide.cta.label}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden
                      className="arrow-badge"
                    />
                  </a>
                )}
              </div>
            </article>
          ))}

          {/* Stage label, pinned to the top-left of the viewport */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-6 top-16 z-20 md:left-10"
          >
            <p className="label-caps italic text-fog">
              Visual Study — {pad(active + 1)} / {pad(TOTAL)}
            </p>
          </div>

          {/* Visual-study progress bar */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-6 bottom-14 z-20 h-[2px] overflow-hidden bg-white/20 md:inset-x-10"
          >
            <div ref={barRef} className="h-full w-0 bg-white" />
          </div>

          {/* HUD */}
          <div
            ref={hudRef}
            className="absolute inset-x-6 bottom-5 z-20 flex items-center justify-between md:inset-x-10"
            style={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={skipToEnd}
              className="label-caps text-fog transition-colors duration-200 hover:text-white"
            >
              [ Skip ]
            </button>
            <span className="label-caps text-fog" aria-live="polite">
              {pad(active + 1)}/{pad(TOTAL)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
