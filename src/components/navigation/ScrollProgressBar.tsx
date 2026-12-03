"use client";

import { useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

/**
 * Fixed top scroll progress bar (adapted from Framer's Scroll_progress_bar).
 * Reads scroll position directly into a MotionValue so it stays synced with
 * Lenis and avoids WAAPI ScrollTimeline clamping issues.
 */
export function ScrollProgressBar() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const body = document.body;
      const scrollHeight = Math.max(
        body.scrollHeight,
        doc.scrollHeight,
        body.offsetHeight,
        doc.offsetHeight,
        body.clientHeight,
        doc.clientHeight,
      );
      const max = Math.max(scrollHeight - doc.clientHeight, 1);
      const y = window.pageYOffset || doc.scrollTop || body.scrollTop || 0;
      progress.set(Math.min(Math.max(y / max, 0), 1));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 right-0 z-[9999] h-[3px]"
    >
      <motion.div
        className="h-full w-full origin-left bg-white will-change-transform"
        style={{ scaleX: progress }}
      />
    </div>
  );
}
