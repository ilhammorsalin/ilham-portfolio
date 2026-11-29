"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { setupGsap } from "@/lib/animations/gsapSetup";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";

interface BannerProps {
  id: string;
  eyebrowIndex: string;
  eyebrowLabel: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  image: string;
}

/**
 * Full-bleed banner (About / Work).
 * Pattern H — background scrolls at 1.0x, text block at ~0.85x
 * (scrubbed y drift of roughly -40px). Dropped on mobile and reduced motion.
 */
export function Banner({
  id,
  eyebrowIndex,
  eyebrowLabel,
  title,
  body,
  ctaLabel,
  ctaHref,
  external = false,
  image,
}: BannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setupGsap();
    if (reduced || !sectionRef.current || !textRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tween = gsap.fromTo(
        textRef.current,
        { y: 0 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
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

  const linkProps = external
    ? { target: "_blank", rel: "noreferrer noopener" }
    : {};

  return (
    <section
      id={id}
      ref={sectionRef as React.RefObject<HTMLElement>}
      aria-label={title}
      className="relative h-[78vh] min-h-[480px] w-full overflow-hidden hairline-t"
    >
      <Image
        src={image}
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
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <Eyebrow index={eyebrowIndex} label={eyebrowLabel} />
        <h2 className="mt-4 font-display text-[clamp(56px,10vw,160px)] font-semibold uppercase leading-none text-white">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-fog md:text-lg">
          {body}
        </p>
        <a
          href={ctaHref}
          {...linkProps}
          className="invert-fill mt-10 border border-hairline px-6 py-3 label-caps"
        >
          [ {ctaLabel} ]
          <ArrowUpRight
            size={13}
            strokeWidth={1.5}
            aria-hidden
            className="arrow-badge"
          />
        </a>
      </div>
    </section>
  );
}
