import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

/** Idempotent GSAP setup — import this once in every client entry that uses GSAP. */
export function setupGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // Motion tokens (DESIGN.md Section 6): expo-out default, hover secondary.
  if (!CustomEase.get("expo-out")) {
    CustomEase.create("expo-out", "0.16, 1, 0.3, 1");
  }
  if (!CustomEase.get("hover-out")) {
    CustomEase.create("hover-out", "0.25, 1, 0.5, 1");
  }
  // Card swipe: symmetric ease-in-out, so it creeps out of rest and eases
  // into the landing slot instead of snapping away.
  if (!CustomEase.get("slide-inout")) {
    CustomEase.create("slide-inout", "0.76, 0, 0.24, 1");
  }
  registered = true;
}

setupGsap();
