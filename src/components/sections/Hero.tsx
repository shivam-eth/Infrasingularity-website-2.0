"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GridBackground } from "@/components/viz/GridBackground";
import { ValidatorLattice } from "@/components/viz/ValidatorLattice";
import { hero } from "@/content/copy";
import { heroPartners } from "@/content/networks";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      // Core line stays visible on SSR (LCP). Everything else starts hidden.
      gsap.set(
        "[data-hero-agentic],[data-hero-sub],[data-hero-ctas],[data-hero-partners]",
        { autoAlpha: 0, y: 10 }
      );
      gsap.set("[data-hero-agentic]", { y: 14 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-eyebrow]", { y: 10, duration: 0.6 })
        .from(
          "[data-hero-core-word]",
          { y: 22, duration: 0.6, stagger: 0.03 },
          "-=0.35"
        )
        // Pause on the core headline — user reads the primary offering first.
        .to(
          "[data-hero-agentic]",
          { autoAlpha: 1, y: 0, duration: 0.85, ease: "power4.out" },
          "+=0.55"
        )
        .to(
          "[data-hero-sub]",
          { autoAlpha: 1, y: 0, duration: 0.55 },
          "-=0.5"
        )
        .to(
          "[data-hero-ctas]",
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.4"
        )
        .to(
          "[data-hero-partners]",
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.35"
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  const coreWords = hero.headline.core.split(" ");

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-[100vh] items-center overflow-hidden pt-24"
    >
      <GridBackground />
      <ValidatorLattice />

      {/* Readability scrim — pushes the lattice back behind a soft
          dark vignette so the headline reads cleanly. Pure CSS, no
          layout impact. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 42%, rgba(7,8,11,0.72) 0%, rgba(7,8,11,0.55) 40%, rgba(7,8,11,0) 75%)",
        }}
      />

      <Container className="relative z-10 text-center">
        <div data-hero-eyebrow className="mx-auto">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[2rem] font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {/* Core line — primary offering, stays visible on SSR for LCP */}
          <span className="block">
            {coreWords.map((w, i) => (
              <span
                key={i}
                data-hero-core-word
                className="mr-[0.25em] inline-block will-change-transform"
              >
                {w}
              </span>
            ))}
          </span>

          {/* Agentic line — revealed after the user reads the core line */}
          <span
            data-hero-agentic
            className="mt-2 block text-[0.78em] font-normal text-[var(--color-accent)] will-change-transform sm:text-[0.72em]"
          >
            {hero.headline.agentic}
          </span>
        </h1>

        <p
          data-hero-sub
          className="mx-auto mt-6 max-w-2xl text-base text-[var(--color-text-secondary)] text-pretty sm:text-lg"
        >
          {hero.sub}
        </p>

        <div
          data-hero-ctas
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>

        <div
          data-hero-partners
          className="mt-20 flex flex-col items-center gap-4"
        >
          <Eyebrow className="opacity-70">Trusted partners</Eyebrow>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {heroPartners.map((p) => (
              <span
                key={p.name}
                className="font-display text-sm tracking-tight text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </Container>

      {/* bottom hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px hairline" />
    </section>
  );
}
