"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { finalCta } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

export function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08, y: 22 });

  useEffect(() => {
    const el = sheenRef.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: -120, opacity: 0 },
        {
          xPercent: 220,
          opacity: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 70%", once: true },
        }
      );
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={rootRef} className="relative py-20 md:py-24">
      <Container>
        <div
          data-reveal
          className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-gradient-to-b from-[var(--color-elevated)] to-[var(--color-card)] px-8 py-20 text-center md:px-16"
        >
          {/* Accent blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,255,255,0.08), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,255,255,0.05), transparent 70%)",
            }}
          />

          {/* Border sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.30), transparent)",
            }}
          />

          {/* GSAP one-shot sheen sweep across the card */}
          <div
            ref={sheenRef}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-0"
            style={{
              background:
                "linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.06) 50%, transparent 80%)",
              mixBlendMode: "plus-lighter",
            }}
          />

          <h2
            data-reveal
            className="relative mx-auto max-w-2xl font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl"
          >
            {finalCta.title}
          </h2>
          <p
            data-reveal
            className="relative mx-auto mt-5 max-w-xl text-[17px] text-[var(--color-text-secondary)]"
          >
            {finalCta.sub}
          </p>

          <div
            data-reveal
            className="relative mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {finalCta.ctas.map((c) => (
              <Button key={c.href} href={c.href} variant={c.variant}>
                {c.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
