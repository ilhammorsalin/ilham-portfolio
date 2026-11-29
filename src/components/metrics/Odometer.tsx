"use client";

import { useEffect, useRef } from "react";
import { rollDigitColumn } from "@/lib/animations/odometer";
import { DUR } from "@/lib/animations/motionTokens";

interface OdometerProps {
  value: number;
  suffix?: string;
  /** Start the roll (flipped by the parent's viewport trigger). */
  play: boolean;
  reduced: boolean;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * One odometer number: clipped digit columns (Pattern F).
 * The strip renders 0-9 stacked; rolling moves the column so the target
 * digit lands in the 1em window.
 */
export function Odometer({ value, suffix = "", play, reduced }: OdometerProps) {
  const colsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (!play) return;
    const chars = String(value).split("");
    chars.forEach((char, i) => {
      const digit = Number.parseInt(char, 10);
      if (Number.isNaN(digit)) return;
      const col = colsRef.current[i];
      if (!col) return;
      rollDigitColumn(col, digit, i * DUR.odometerStagger, reduced);
    });
  }, [play, reduced, value]);

  const chars = String(value).split("");

  return (
    <span
      className="inline-flex items-baseline leading-none text-white"
      aria-label={`${value}${suffix}`}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block h-[1em] overflow-hidden align-baseline"
        >
          <span
            ref={(el) => {
              colsRef.current[i] = el;
            }}
            className="flex flex-col will-change-transform"
          >
            {DIGITS.map((n) => (
              <span
                key={n}
                className="flex h-[1em] items-center justify-center"
              >
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
      {suffix && <span aria-hidden className="text-flare-bright">{suffix}</span>}
    </span>
  );
}
