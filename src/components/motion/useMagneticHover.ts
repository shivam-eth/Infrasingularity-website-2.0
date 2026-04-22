"use client";

import { RefObject, useEffect } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "./useReducedMotion";

export function useMagneticHover(
  ref: RefObject<HTMLElement | null>,
  { strength = 0.3, max = 8 }: { strength?: number; max?: number } = {}
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      xTo(Math.max(-max, Math.min(max, dx * strength)));
      yTo(Math.max(-max, Math.min(max, dy * strength)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, reduced, strength, max]);
}
