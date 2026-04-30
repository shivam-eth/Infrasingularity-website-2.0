"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GridBackground } from "@/components/viz/GridBackground";
import { RegionMap } from "@/components/viz/RegionMap";
import { OpsDesk } from "@/components/viz/OpsDesk";

const DottedSurface = dynamic(
  () => import("@/components/viz/DottedSurface").then((m) => ({ default: m.DottedSurface })),
  { ssr: false }
);
import { hero } from "@/content/copy";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Hero — "The Operations Desk".
 *
 * Asymmetric 12-col Swiss grid:
 *   - Left (8 col): editorial serif display headline + sub + CTAs
 *   - Right (4 col): live OpsDesk telemetry panel (above fold)
 *
 * Animation restraint: core headline stays visible on SSR for LCP.
 * Secondary beats fade in with a single motion language (y+opacity).
 * No scale, no slide-from-side, no spring.
 */
export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.set(
        "[data-hero-agentic],[data-hero-sub],[data-hero-ctas],[data-hero-ops]",
        { autoAlpha: 0, y: 10 }
      );
      gsap.set("[data-hero-agentic]", { y: 14 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-eyebrow]", { y: 10, duration: 0.6 })
        .from(
          "[data-hero-core-word]",
          { y: 22, duration: 0.6, stagger: 0.025 },
          "-=0.35"
        )
        .to(
          "[data-hero-ops]",
          { autoAlpha: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .to(
          "[data-hero-agentic]",
          { autoAlpha: 1, y: 0, duration: 0.85, ease: "power4.out" },
          "+=0.35"
        )
        .to(
          "[data-hero-sub]",
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.5"
        )
        .to(
          "[data-hero-ctas]",
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.4"
        )
;
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const el = mapRef.current;
    if (!el) return;
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.12}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  // Split core/coreB into words for staggered reveal.
  const coreWords = hero.headline.core.split(" ");
  const coreBWords = hero.headline.coreB.split(" ");

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-20 sm:pb-28"
    >
      <GridBackground />
      <div ref={mapRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <RegionMap />
      </div>

      {/* Dotted surface — Three.js wave. Hidden on mobile to avoid loading
          the ~100 kB Three bundle on small screens. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[0] hidden md:block">
        <DottedSurface />
      </div>

      {/* Readability scrim — soft dark vignette so text reads cleanly
          over the engraved map. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 35% 45%, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.58) 40%, rgba(0,0,0,0) 75%)",
        }}
      />

      <Container className="relative z-10">
        {/* Asymmetric 12-col: headline left (lg:8), ops desk right (lg:4).
            On mobile stacks ops desk ABOVE headline — live data sells
            harder than marketing copy on small screens. */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* OpsDesk — headline takes priority on mobile for clarity;
              OpsDesk moves to right column on desktop. */}
          <div
            data-hero-ops
            className="order-2 lg:order-2 lg:col-span-4 lg:col-start-9 lg:mt-20"
          >
            <OpsDesk />
          </div>

          {/* Editorial headline column — first on all screen sizes */}
          <div className="order-1 lg:order-1 lg:col-span-8">
            <div data-hero-eyebrow>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </div>

            <h1 className="mt-6 font-display-editorial text-[2.25rem] font-light leading-[1.02] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
              {/* Beat 1 — core (dominant) */}
              <span className="block">
                {coreWords.map((w, i) => (
                  <span
                    key={`a-${i}`}
                    data-hero-core-word
                    className="mr-[0.22em] inline-block will-change-transform"
                  >
                    {w}
                  </span>
                ))}
              </span>

              {/* Beat 2 — kicker / qualifier (demoted, ~40% scale) */}
              <span className="mt-3 block text-[1.25rem] font-light leading-snug tracking-normal text-[var(--color-text-secondary)] sm:text-[1.5rem] lg:text-[1.875rem]">
                {coreBWords.map((w, i) => (
                  <span
                    key={`b-${i}`}
                    data-hero-core-word
                    className="mr-[0.18em] inline-block will-change-transform"
                  >
                    {w}
                  </span>
                ))}
              </span>
            </h1>

            {/* Beat 3 — trust mark. Mono caps + tracked letters + accent.
                Reads as a stamp/credential, not as a tagline. */}
            <div
              data-hero-agentic
              className="mt-5 inline-flex items-center gap-3 will-change-transform"
            >
              <span aria-hidden className="h-px w-6 bg-[var(--color-accent)]/60" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)] sm:text-[11px]">
                {hero.headline.agentic}
              </span>
            </div>

            <p
              data-hero-sub
              className="mt-7 max-w-xl text-[17px] leading-[1.65] text-[var(--color-text-secondary)] text-pretty"
            >
              {hero.sub}
            </p>

            <div
              data-hero-ctas
              className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="secondary" icon={false}>
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* Metrics strip — 4 live KPIs anchoring hero credibility */}
            <div
              data-hero-ctas
              className="mt-10 grid grid-cols-2 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] sm:grid-cols-4"
            >
              {hero.metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={[
                    "flex flex-col gap-2 bg-[var(--color-card)]/70 px-5 py-5 backdrop-blur-sm",
                    "border-[var(--color-border-subtle)]",
                    i % 2 !== 0 ? "border-l" : "",
                    i >= 2 ? "border-t" : "",
                    "sm:border-t-0",
                    i > 0 ? "sm:border-l" : "",
                  ].join(" ")}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display tabular-nums text-[1.55rem] font-medium leading-none tracking-tight text-[var(--color-text-primary)]">
                      {m.value}
                    </span>
                    {m.live && (
                      <span className="live-dot flex-none" aria-label="live" />
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                    {m.label}
                  </div>
                  <div className="text-[11px] leading-snug text-[var(--color-text-muted)]">
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </Container>

      {/* Bottom hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px hairline" />
    </section>
  );
}
