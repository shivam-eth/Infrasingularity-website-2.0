"use client";

import { RefObject, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { useReducedMotion } from "./useReducedMotion";

type Options = {
  /** Pixel offset applied across the scrub range. Positive → moves down as you scroll. */
  y?: number;
  /** Optional scale at end of scrub. 1 = no scale. */
  scale?: number;
  /** Scroll range, GSAP-compatible `start`/`end`. */
  start?: string;
  end?: string;
};

/**
 * Modular parallax: scrubs a target's y-translate (and optional scale) to scroll
 * progress. Skips on reduced-motion, cleans up on unmount.
 */
export function useScrollParallax(
  targetRef: RefObject<HTMLElement | null>,
  { y = -80, scale = 1, start = "top top", end = "bottom top" }: Options = {}
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = targetRef.current;
    if (!el || reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y,
        scale,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [targetRef, y, scale, start, end, reduced]);
}
