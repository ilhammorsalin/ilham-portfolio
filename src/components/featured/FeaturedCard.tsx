"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { createInsetExpand } from "@/lib/animations/insetExpand";
import { runGlyphFlicker } from "@/lib/animations/glyphStagger";
import { projectHref, type Project } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface FeaturedCardProps {
  project: Project;
  priority?: boolean;
}

/**
 * 03 — Featured work card.
 * Pattern C: media frame enters inset (~68vw) and expands to 100vw as it
 * reaches viewport center (scrubbed ScrollTrigger). Caption sits centered
 * in the middle of the image; on FIRST view the title flickers in
 * (randomized letter order — same Pattern B variant as the hero) while
 * meta/description/CTA fade in around it. Runs once per card.
 */
export function FeaturedCard({ project, priority = false }: FeaturedCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setupGsap();
    const card = cardRef.current;
    if (!card) return;
    const cleanupExpand = createInsetExpand(card, reduced);
    if (reduced) return cleanupExpand;

    const titleEl = titleRef.current;
    const caption = captionRef.current;
    if (!titleEl || !caption) return cleanupExpand;

    // Pre-hide caption content; revealed on first intersection
    const glyphs = titleEl.querySelectorAll<HTMLElement>("[data-glyph-index]");
    const fadeItems = caption.querySelectorAll<HTMLElement>("[data-fade-item]");
    gsap.set(glyphs, { opacity: 0 });
    gsap.set(fadeItems, { opacity: 0 });

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played || !entries.some((e) => e.isIntersecting)) return;
        played = true;
        io.disconnect();
        // Title: randomized flicker (Pattern B variant); rest: soft fade
        runGlyphFlicker(titleEl, 0, false);
        gsap.to(fadeItems, {
          opacity: 1,
          duration: 0.7,
          delay: 0.35,
          stagger: 0.09,
          ease: "power2.out",
        });
      },
      { threshold: 0.35 }
    );
    io.observe(card);

    return () => {
      io.disconnect();
      gsap.killTweensOf([...glyphs, ...fadeItems]);
      cleanupExpand();
    };
  }, [reduced]);

  return (
    <article
      ref={cardRef}
      className="relative mx-auto w-full overflow-hidden bg-ink will-change-[width] md:w-[68vw]"
    >
      <div className="relative h-[62vh] min-h-[380px] w-full md:h-[72vh]">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category}`}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
        />
        {/* legibility scrim for the centered caption */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-black/45"
        />
      </div>

      <figcaption
        ref={captionRef as React.RefObject<HTMLElement>}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center md:px-10"
      >
        <p data-fade-item className="label-caps italic text-fog">
          {project.number} — {project.category}
        </p>
        <h3
          ref={titleRef}
          className="mt-3 font-display text-5xl font-semibold uppercase leading-none text-white md:text-7xl"
        >
          <span className="sr-only">{project.title}</span>
          {project.title.split("").map((char, i) =>
            char === " " ? (
              <span
                key={`space-${i}`}
                aria-hidden
                className="inline-block"
                style={{ width: "0.25em" }}
              />
            ) : (
              <span
                key={`${char}-${i}`}
                data-glyph-index={i}
                aria-hidden
                className="inline-block"
              >
                {char}
              </span>
            ),
          )}
        </h3>
        <p
          data-fade-item
          className="mt-4 max-w-md text-sm leading-relaxed text-fog md:text-base"
        >
          {project.description}
        </p>
        <a
          data-fade-item
          href={projectHref(project)}
          target="_blank"
          rel="noreferrer noopener"
          className="invert-fill mt-6 border border-hairline px-5 py-2.5 label-caps"
        >
          [ View Project ]
          <ArrowUpRight
            size={13}
            strokeWidth={1.5}
            aria-hidden
            className="arrow-badge"
          />
        </a>
      </figcaption>
    </article>
  );
}
