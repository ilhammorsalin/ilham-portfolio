"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { DUR, EASE } from "@/lib/animations/motionTokens";
import { projectHref, projects } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * 04 — Projects showcase (CHARACTERS pattern, references/characters-gemini.md).
 *
 * Left column: full-bleed portrait viewport. Switching slides the incoming
 * image in from the left edge (xPercent -100 -> 0) over the outgoing one, which
 * stays pinned underneath.
 * Right column: oversized title, bio, and metadata. Bio + meta resolve first
 * (0.3s), the title words trail by 0.12s (0.4s, 0.08 stagger).
 * Bottom dock: repeating thumbnail strip. Clicking a card shifts the track so
 * it lands in the far-left slot with a white frame; only one card is ever
 * framed, so the marker doesn't repeat with the strip. The two
 * arrow buttons beside the title step through the same set (wrapping), by
 * shifting the track one slot from wherever it currently sits.
 *
 * The swipe itself is intentionally slow (DUR.slide, 0.9s) on a symmetric
 * ease-in-out: it creeps out of rest, glides, and eases into the landing slot
 * rather than shooting off and decelerating.
 *
 * The dock repeats the 5 projects so the track always has cards on both sides
 * of the settled slot; after each shift it snaps back by whole periods, which
 * is visually identical because the strip is periodic.
 */

const GAP = 12; // must match the dock's gap-3
/**
 * Enough repeats that the dock stays filled after any click, so the periodic
 * snap back to the middle copy is invisible.
 */
const COPIES = 8;
/** Rendered-card index parked at slot 0 once settled (middle copy). */
const CENTER = Math.floor(COPIES / 2) * projects.length;

/** useLayoutEffect on the client, useEffect during SSR (no hydration warning). */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const dockCards = Array.from({ length: COPIES * projects.length }, (_, k) => ({
  index: k,
  project: projects[k % projects.length],
}));

export function ProjectsShowcase() {
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  /**
   * Rendered-card index wearing the white frame. Only ever one card, so the
   * selection never multiplies along the repeating strip.
   */
  const [framed, setFramed] = useState(CENTER);
  const reduced = usePrefersReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  /** Rendered-card index at slot 0. GSAP owns the transform, so keep it in a ref. */
  const slotRef = useRef(CENTER);
  const strideRef = useRef(0);
  const firstRun = useRef(true);
  const outgoingRef = useRef<number | null>(null);

  const project = projects[active];

  // Keep the track parked on the settled slot across responsive resizes.
  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    setupGsap();

    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined;
      if (!first) return;
      strideRef.current = first.offsetWidth + GAP;
      gsap.set(track, { x: -slotRef.current * strideRef.current });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Portrait wipe + text stagger on every project switch.
  useIsoLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const incomingSlide = slideRefs.current[active];
    const outgoingIdx = outgoingRef.current;
    const outgoingSlide =
      outgoingIdx !== null ? slideRefs.current[outgoingIdx] : null;
    const title = titleRef.current;
    const bio = bioRef.current;
    const meta = metaRef.current;
    if (!incomingSlide || !title || !bio || !meta) return;

    if (reduced) {
      outgoingRef.current = null;
      setOutgoing(null);
      gsap.set(incomingSlide, { xPercent: 0 });
      return;
    }

    setupGsap();
    if (outgoingSlide) {
      gsap.killTweensOf(outgoingSlide);
      gsap.set(outgoingSlide, { xPercent: 0 });
    }
    gsap.killTweensOf(incomingSlide);

    const words = title.querySelectorAll("[data-word]");
    const tl = gsap.timeline({
      onComplete: () => {
        outgoingRef.current = null;
        setOutgoing(null);
      },
    });
    tl.fromTo(
      incomingSlide,
      { xPercent: -100 },
      { xPercent: 0, duration: DUR.slide, ease: EASE.slide },
      0,
    );
    tl.fromTo(
      [bio, meta],
      { opacity: 0 },
      { opacity: 1, duration: DUR.crossfade, ease: EASE.hover },
      0.1,
    );
    tl.fromTo(
      words,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, stagger: 0.08, ease: EASE.expo },
      0.24,
    );

    return () => {
      tl.kill();
      gsap.set([bio, meta, ...words], { clearProps: "opacity" });
    };
  }, [active, reduced]);

  const select = useCallback(
    (cardIndex: number) => {
      const nextActive =
        ((cardIndex % projects.length) + projects.length) % projects.length;

      const track = trackRef.current;
      const stride = strideRef.current;
      if (!track || !stride) return;

      setupGsap();
      gsap.killTweensOf(track);
      setFramed(cardIndex);

      if (nextActive !== active) {
        if (reduced) {
          outgoingRef.current = null;
          setOutgoing(null);
        } else {
          outgoingRef.current = active;
          setOutgoing(active);
        }
        setActive(nextActive);
      }

      if (reduced) {
        gsap.set(track, { x: -cardIndex * stride });
        slotRef.current = cardIndex;
        return;
      }

      // Record the target slot before the tween so a rapid second click steps
      // from where the track is heading, not where it started.
      slotRef.current = cardIndex;
      gsap.to(track, {
        x: -cardIndex * stride,
        duration: DUR.slide,
        ease: EASE.slide,
        onComplete: () => {
          const settled =
            ((cardIndex % projects.length) + projects.length) %
              projects.length +
            CENTER;
          // Snap the track and move the frame to the card now in that slot, in
          // the same tick, so the frame never appears to travel on its own.
          gsap.set(track, { x: -settled * strideRef.current });
          slotRef.current = settled;
          setFramed(settled);
        },
      });
    },
    [active, reduced],
  );

  /** Arrow buttons: step one project forward/back, wrapping around the set. */
  const step = useCallback(
    (dir: 1 | -1) => select(slotRef.current + dir),
    [select],
  );

  return (
    <>
      {/* Main 50/50 stage */}
      <div className="grid border-b border-white/15 md:grid-cols-2">
        {/* Left — portrait viewport */}
        <div className="relative h-[54vh] min-h-[320px] overflow-hidden md:h-[74vh] md:border-r md:border-white/15">
          {projects.map((p, i) => {
            const isIncoming = i === active;
            const isOutgoing = i === outgoing;
            const isVisible = isIncoming || isOutgoing;

            return (
              <div
                key={p.number}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                aria-hidden={!isIncoming}
                className="absolute inset-0"
                style={{
                  zIndex: isIncoming ? 10 : isOutgoing ? 5 : 0,
                  visibility: isVisible ? "visible" : "hidden",
                }}
              >
                <Image
                  src={p.image}
                  alt={isIncoming ? `${p.title} — ${p.category}` : ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            );
          })}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          />

          {/* Pagination bars — one per project, active bar widens */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1">
            {projects.map((p, i) => (
              <button
                key={p.number}
                type="button"
                onClick={() => select(CENTER + i)}
                aria-label={`Show ${p.title}`}
                aria-pressed={i === active}
                className={`h-[3px] transition-all duration-300 ${
                  i === active ? "w-7 bg-white" : "w-3 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right — editorial stack */}
        <div className="flex flex-col justify-between gap-10 px-6 py-10 md:px-14 md:py-12">
          <div className="flex items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="label-caps italic text-fog">
                {project.number} — {project.category}
              </p>
              <h3
                ref={titleRef}
                className="mt-5 font-display text-[clamp(38px,5vw,76px)] font-semibold uppercase leading-[0.95] text-white"
              >
                <span className="sr-only">{project.title}</span>
                {project.title.split(" ").map((word, i) => (
                  <span
                    key={`${word}-${i}`}
                    data-word
                    aria-hidden
                    className="mr-[0.22em] inline-block"
                  >
                    {word}
                  </span>
                ))}
              </h3>
            </div>

            {/* Prev / next — sit beside the title, hard against the right edge */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous project"
                aria-controls="projects-dock"
                className="invert-fill h-11 w-11 justify-center border border-hairline"
              >
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next project"
                aria-controls="projects-dock"
                className="invert-fill h-11 w-11 justify-center border border-hairline"
              >
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          </div>

          <div>
            <p
              ref={bioRef}
              className="max-w-[46ch] text-[11px] uppercase leading-[1.7] tracking-[0.06em] text-white/85 md:text-xs"
            >
              {project.description}
            </p>

            <div
              ref={metaRef}
              className="mt-8 grid grid-cols-2 gap-8 border-t border-white/15 pt-6"
            >
              <div>
                <span className="label-caps mb-2 block text-dim">Stack</span>
                <span className="label-caps text-white">
                  {project.technologies.join(" · ")}
                </span>
              </div>
              <div>
                <span className="label-caps mb-2 block text-dim">Scope</span>
                <span className="label-caps text-white">{project.category}</span>
              </div>
            </div>

            <a
              href={projectHref(project)}
              target="_blank"
              rel="noreferrer noopener"
              className="invert-fill mt-8 border border-hairline px-5 py-2.5 label-caps"
            >
              [ View Project ]
              <ArrowUpRight
                size={13}
                strokeWidth={1.5}
                aria-hidden
                className="arrow-badge"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom thumbnail dock */}
      <div className="overflow-hidden py-3 md:py-4">
        <div
          id="projects-dock"
          ref={trackRef}
          className="flex gap-3 pl-4 will-change-transform"
        >
          {dockCards.map(({ index, project: p }) => {
            const isFramed = index === framed;
            // Only the middle copy is exposed to assistive tech / tab order;
            // the outer copies exist so the strip keeps cards on both sides.
            const ghost =
              index < CENTER || index >= CENTER + projects.length;
            return (
              <button
                key={index}
                type="button"
                onClick={() => select(index)}
                aria-hidden={ghost || undefined}
                tabIndex={ghost ? -1 : undefined}
                aria-label={ghost ? undefined : `Show ${p.title}`}
                aria-pressed={ghost ? undefined : isFramed}
                className={`group flex w-[128px] shrink-0 flex-col gap-2 border p-2 text-left transition-colors duration-200 md:w-[164px] ${
                  isFramed
                    ? "border-white"
                    : "border-transparent hover:border-white/30"
                }`}
              >
                <span className="relative block aspect-square w-full overflow-hidden bg-ink">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="164px"
                    className="object-cover"
                  />
                </span>
                <span
                  className={`label-caps truncate transition-colors duration-200 ${
                    isFramed ? "text-white" : "text-dim group-hover:text-white"
                  }`}
                >
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
