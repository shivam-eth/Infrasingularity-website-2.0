"use client";

import { RefObject, useEffect } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "./useReducedMotion";

export function useTiltHover(
  ref: RefObject<HTMLElement | null>,
  { max = 6, scale = 1.01 }: { max?: number; scale?: number } = {}
) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    gsap.set(el, { transformPerspective: 800, transformStyle: "preserve-3d" });

    const rxTo = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
    const ryTo = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
    const sxTo = gsap.quickTo(el, "scale", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rxTo(-py * max);
      ryTo(px * max);
      sxTo(scale);
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      sxTo(1);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, reduced, max, scale]);
}
