"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

/**
 * SmoothScroll — mounts Lenis once on the client and drives
 * its RAF loop via requestAnimationFrame.
 *
 * GSAP ScrollTrigger integration: if GSAP ST is on the page we
 * proxy the scroll position so pinning and scrub work correctly
 * with the virtual scroll position rather than the native one.
 *
 * Respects `prefers-reduced-motion` — when the user has opted out
 * of motion we skip Lenis entirely and fall back to native scroll.
 */
export function SmoothScroll({ children }: { children?: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Honour OS-level reduced-motion preference.
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // On touch devices, iOS momentum scroll is native and fights Lenis.
    // Disable Lenis on touch so scroll feels native and fluid on mobile.
    const isTouch = navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Wire Lenis into GSAP ScrollTrigger if it's present on the page.
    // We do a dynamic import so this file has zero hard dep on GSAP.
    import("gsap/ScrollTrigger")
      .then(({ ScrollTrigger }) => {
        lenis.on("scroll", ScrollTrigger.update);
        ScrollTrigger.addEventListener("refresh", () => lenis.resize());
        ScrollTrigger.refresh();
      })
      .catch(() => {
        // GSAP not loaded — fine, Lenis runs standalone.
      });

    // RAF loop.
    let raf: number;
    function tick(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
