"use client";

/**
 * Single place where GSAP plugins are registered. Import gsap, ScrollTrigger,
 * SplitText and useGSAP from here so registration happens exactly once.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // iOS Safari resizes the viewport as its toolbar shows/hides; ignore those
  // so scrubbed effects don't re-measure (and jump) mid-scroll.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Shared media queries (keep in sync with docs/motion-spec.md). */
export const MQ = {
  desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 899.98px) and (prefers-reduced-motion: no-preference)",
  /** Phones in portrait: tall enough to hold the hero in a sticky stage. */
  mobileTall: "(max-width: 899.98px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  /** Short phones and landscape screens: normal flow keeps the introduction and CTA reachable. */
  mobileShort: "(max-width: 899.98px) and (max-height: 699.98px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
