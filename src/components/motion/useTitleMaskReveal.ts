"use client";

import { RefObject, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { useReducedMotion } from "./useReducedMotion";

type Options = {
  start?: string;
  duration?: number;
  delay?: number;
};

/**
 * Reveals a headline by animating its `clip-path` inset from right → 0, paired
 * with a small y lift. Runs once when the target scrolls into view. Falls back
 * to a static, fully-visible state under `prefers-reduced-motion`.
 */
export function useTitleMaskReveal(
  targetRef: RefObject<HTMLElement | null>,
  { start = "top 85%", duration = 1.1, delay = 0 }: Options = {}
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(el, { clipPath: "inset(0 0% 0 0)", opacity: 1, y: 0 });
        return;
      }
      gsap.set(el, { clipPath: "inset(0 100% 0 0)", opacity: 1, y: 14 });
      gsap.to(el, {
        clipPath: "inset(0 0% 0 0)",
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once: true },
      });
    });

    return () => ctx.revert();
  }, [targetRef, start, duration, delay, reduced]);
}
