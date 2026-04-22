"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Card } from "@/components/ui/Card";
import { Iso3DIcon } from "@/components/ui/Iso3DIcon";
import { infraPlatform } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";
import { gsap } from "@/components/motion/gsap-register";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

export function InfraPlatform() {
  const rootRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.1 });

  // Scroll-scrubbed parallax: each card rises at a slightly different rate as
  // the section enters the viewport, giving the grid depth instead of the
  // usual flat fade-up.
  useEffect(() => {
    const grid = gridRef.current;
    const root = rootRef.current;
    if (!grid || !root || reduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-pcard]", grid);
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { yPercent: 12 + i * 4 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              end: "center 40%",
              scrub: 0.6,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="infrastructure"
      className="relative py-20 md:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <div data-reveal>
            <SectionMarker number="03" label={infraPlatform.eyebrow} tone="accent" />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl"
          >
            {infraPlatform.title}
          </h2>
          <p
            data-reveal
            className="mt-5 text-[17px] text-[var(--color-text-secondary)]"
          >
            {infraPlatform.sub}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {infraPlatform.products.map((p) => (
            <div
              key={p.slug}
              data-reveal
              data-pcard
              className="h-full [perspective:1200px]"
            >
              <Card tilt glow className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between">
                    {/* 3D isometric icon — gives each product a volumetric anchor */}
                    <div className="-mt-2 -ml-1">
                      <Iso3DIcon
                        variant={p.slug as "validator" | "naas" | "rpc" | "clusters"}
                      />
                    </div>
                    <Link
                      href={p.href}
                      aria-label={`Learn more about ${p.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-all hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)] hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-medium tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    {p.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[var(--color-border-subtle)] pt-5">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1 w-1 flex-none rounded-full bg-[var(--color-accent)]/70"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </Container>

      {/* Ambient depth field behind the grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 85% 40%, rgba(143,181,198,0.08), transparent 60%), radial-gradient(ellipse 40% 50% at 15% 80%, rgba(158,179,191,0.06), transparent 60%)",
        }}
      />
    </section>
  );
}
