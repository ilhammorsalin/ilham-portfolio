"use client";

import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Infinite text wheel, ported from Framer's InfinityText component
 * (framer.com/m/InfinityText-sCMW9t, module jdbpeiMUt51NiAp1k7xZ).
 *
 * The list is endless: the position is a float slot index, and every rendered
 * slot maps to `modulo(round(position) + slot, items.length)`. Rows above and
 * below the centre curve right and grow toward the middle using the original
 * gaussian falloff, and a spring settles the list back onto a whole slot after
 * a drag. The centre row is marked by the triangle at the left edge.
 *
 * Deliberate deviations from the original:
 * - No wheel hijacking. The original preventDefaults `wheel` to capture the
 *   page scroll; here that would trap the user inside the section, so the wheel
 *   is drag-only (mouse), which keeps page scrolling intact.
 * - no touch drag — `touch-action: pan-y` lets vertical page scroll win.
 * - Layout comes from CSS custom properties (`--row`, `--offset`, `--curve-x`)
 *   instead of measured pixels, so the server-rendered markup already sits in
 *   its final positions and nothing jumps on hydration.
 * - Presentational: the wheel is aria-hidden and the real list is rendered as
 *   an sr-only <ul> by the section.
 */

/** Slots mounted either side of the centre. */
const RADIUS = 7;
/** How far an item at the centre is pushed right of the resting text column. */
const CURVE = 160;
/** Slots travelled per pixel of pointer drag. */
const DRAG = 0.0065;
const ARROW = { size: 28, gap: 28 };
const SPRING = { type: "spring", stiffness: 150, damping: 19, mass: 1 } as const;

const modulo = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

const slots = Array.from({ length: RADIUS * 2 + 1 }, (_, i) => i - RADIUS);

export function InfinityList({ items }: { items: string[] }) {
  const reduced = usePrefersReducedMotion();

  const [rendered, setRendered] = useState(0);
  const position = useMotionValue(0);
  useMotionValueEvent(position, "change", setRendered);

  const targetRef = useRef(0);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerY = useRef<number | null>(null);

  const animateTo = useCallback(
    (next: number) => {
      animRef.current?.stop();
      animRef.current = animate(
        position,
        next,
        reduced ? { duration: 0 } : SPRING,
      );
    },
    [position, reduced],
  );

  /** After the pointer rests, round to the nearest slot so the list can loop. */
  const settle = useCallback(
    (delay = 90) => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(() => {
        targetRef.current = Math.round(targetRef.current);
        animateTo(targetRef.current);
      }, delay);
    },
    [animateTo],
  );

  const moveByPixels = useCallback(
    (pixels: number) => {
      const next = targetRef.current + pixels * DRAG;
      targetRef.current = Math.max(
        rendered - 9,
        Math.min(rendered + 9, next),
      );
      animateTo(targetRef.current);
      settle();
    },
    [animateTo, rendered, settle],
  );

  useEffect(
    () => () => {
      animRef.current?.stop();
      if (settleTimer.current) clearTimeout(settleTimer.current);
    },
    [],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    pointerY.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerY.current === null) return;
    moveByPixels(pointerY.current - event.clientY);
    pointerY.current = event.clientY;
  };

  const onPointerUp = () => {
    if (pointerY.current === null) return;
    pointerY.current = null;
    settle(0);
  };

  if (items.length === 0) return null;

  const centre = Math.round(rendered);
  const fraction = rendered - centre;

  return (
    <div
      aria-hidden
      suppressHydrationWarning
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative h-[550px] cursor-ns-resize touch-pan-y select-none overflow-hidden text-[clamp(52px,9.5vw,124px)] font-display font-semibold uppercase leading-[1.05] tracking-[-0.01em] [--row:clamp(72px,11.5vw,148px)] md:h-[750px] lg:h-[800px]"
    >
      {/* Centre marker */}
      <div
        className="pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 text-white"
        style={{ left: 0, width: ARROW.size, height: ARROW.size }}
      >
        <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%">
          <path d="M7 4L19 12L7 20V4Z" fill="currentColor" />
        </svg>
      </div>

      {slots.map((slot) => {
        const offset = slot - fraction;
        const distance = Math.abs(offset);
        const strength = Math.exp(-0.5 * (distance / 2.05) ** 2);
        const curveX = Number((strength * CURVE).toFixed(4));
        const scale = Number((0.94 + strength * 0.075).toFixed(4));
        const opacity = Number(Math.max(0.14, 1 - distance * 0.13).toFixed(4));
        const roundedOffset = Number(offset.toFixed(4));

        return (
          <div
            key={slot}
            suppressHydrationWarning
            className="absolute top-1/2 whitespace-nowrap text-white"
            style={
              {
                left: `${ARROW.size + ARROW.gap - CURVE}px`,
                opacity,
                transform:
                  "translate3d(calc(var(--curve-x) * 1px), calc(var(--offset) * var(--row) - 50%), 0) scale(var(--scale))",
                transformOrigin: "left center",
                "--offset": roundedOffset,
                "--curve-x": curveX,
                "--scale": scale,
              } as CSSProperties
            }
          >
            {items[modulo(centre + slot, items.length)]}
          </div>
        );
      })}
    </div>
  );
}
