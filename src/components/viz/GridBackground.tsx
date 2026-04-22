"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { useScrollParallax } from "@/components/motion/useScrollParallax";

export function GridBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Scrub the radial glow upward as the hero scrolls — low-key depth.
  useScrollParallax(glowRef, { y: -140, start: "top top", end: "bottom top" });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      xTo(-x);
      yTo(-y);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div ref={ref} className="absolute inset-[-8%] grid-bg opacity-70" />
      {/* Radial glow under headline */}
      <div
        ref={glowRef}
        className="absolute left-1/2 top-[35%] -z-10 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, rgba(110,231,255,0.22), rgba(110,231,255,0.08) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
      {/* Soft noise/vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(7,8,11,0) 30%, rgba(7,8,11,0.9) 80%)",
        }}
      />
    </div>
  );
}
