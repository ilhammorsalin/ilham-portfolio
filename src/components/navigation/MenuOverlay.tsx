"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, Mail } from "lucide-react";
import { EASE } from "@/lib/animations/motionTokens";
import { getLenis } from "@/lib/lenis";
import { CONTACT } from "@/lib/projects";

const ITEMS: Array<{ label: string; hash: string; index: number }> = [
  { label: "Home", hash: "#home", index: 0 },
  { label: "Work", hash: "#work", index: 1 },
  { label: "About", hash: "#about", index: 2 },
  { label: "Contact", hash: "#contact", index: 3 },
];

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (hash: string) => (e: React.MouseEvent) => void;
}

/**
 * Mobile menu — simple full-screen overlay [ours].
 * Items fade/slide in (y 60 -> 0, opacity 0 -> 1, 0.07s stagger),
 * reverse on close (Section 8).
 */
export function MenuOverlay({ open, onClose, onNavigate }: MenuOverlayProps) {
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col bg-void"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE.framerHover }}
        >
          <div className="relative flex h-11 items-center px-4 md:px-6">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center text-white"
            >
              <X size={20} strokeWidth={1.5} aria-hidden />
            </button>
            <span className="absolute left-1/2 -translate-x-1/2 font-display text-[15px] font-bold tracking-[0.08em] text-white">
              ILHAM<span className="text-fog">/</span>
            </span>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-6">
            {ITEMS.map((item) => (
              <motion.a
                key={item.hash}
                href={item.hash}
                onClick={(e) => {
                  onNavigate(item.hash)(e);
                }}
                className="hairline-t py-5 font-display text-5xl font-semibold uppercase leading-none text-white"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 60 }}
                transition={{
                  duration: 0.4,
                  ease: EASE.framerHover,
                  delay: item.index * 0.07,
                }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.div
              className="mt-10 flex items-center gap-6 text-fog"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ duration: 0.4, ease: EASE.framerHover, delay: 0.28 }}
            >
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="flex items-center gap-2 text-white"
              >
                <Github size={16} strokeWidth={1.5} aria-hidden />
                <span className="label-caps">GitHub</span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label="Send email"
                className="flex items-center gap-2 text-white"
              >
                <Mail size={16} strokeWidth={1.5} aria-hidden />
                <span className="label-caps">Email</span>
              </a>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
