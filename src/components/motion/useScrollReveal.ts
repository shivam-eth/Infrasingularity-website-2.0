"use client";

import { RefObject, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { useReducedMotion } from "./useReducedMotion";

type Options = {
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  delay?: number;
};

export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  {
    selector = "[data-reveal]",
    y = 28,
    stagger = 0.08,
    duration = 0.9,
    start = "top 82%",
    delay = 0,
  }: Options = {}
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(selector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start,
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [containerRef, selector, y, stagger, duration, start, delay, reduced]);
}
