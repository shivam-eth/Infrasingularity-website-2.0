"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Badge } from "@/components/ui/Badge";
import { AgenticFlow } from "@/components/viz/AgenticFlow";
import { LegacyStackCompare } from "@/components/viz/LegacyStackCompare";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { agentic } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

/**
 * AgenticInfra — "The Round Trip"
 *
 * Narrative structure:
 *   1. Setup  — introduce Atlas + the 50k USDC→wETH scenario
 *   2. Compare — legacy stack (9 calls) vs ours (1 call)
 *   3. Demo   — live phase-by-phase flow of what happens inside the one call
 *   4. Offer  — three agentic products + waitlist
 */
export function AgenticInfra() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section
      ref={rootRef}
      id="agentic"
      className="relative overflow-hidden py-28 md:py-36"
    >
      {/* Soft brass ambient — barely there */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(201,168,106,0.05), transparent 60%)",
        }}
      />

      <Container>
        <div className="max-w-3xl">
          <div data-reveal>
            <SectionMarker number="03" label="Agentic Infrastructure" tone="agentic" />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-[3.5rem]"
          >
            {agentic.title}
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-[var(--color-text-secondary)] text-pretty"
          >
            {agentic.sub}
          </p>
        </div>

        {/* Compare — the single "aww" moment for technical buyers */}
        <div data-reveal className="mt-12">
          <LegacyStackCompare />
        </div>

        {/* Demo — inside the one call */}
        <div
          data-reveal
          className="mt-20 border-t border-[var(--color-border-subtle)] pt-12"
        >
          <div className="mb-8 flex items-baseline justify-between">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Inside the one call
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Live demo
            </div>
          </div>
          <AgenticFlow />
        </div>

        {/* Product blocks */}
        <div className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-3">
          {agentic.blocks.map((b) => (
            <div
              key={b.title}
              data-reveal
              className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 p-6 transition-colors hover:border-[var(--color-accent)]/30"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-medium tracking-tight text-[var(--color-text-primary)]">
                  {b.title}
                </h3>
                <Badge tone={b.statusTone}>{b.status}</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {b.body}
              </p>
            </div>
          ))}
        </div>

        {/* Waitlist */}
        <div
          data-reveal
          className="mt-16 flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/60 p-8 text-center"
        >
          <Eyebrow tone="accent">Early access</Eyebrow>
          <h3 className="font-display-editorial text-2xl font-light tracking-tight text-[var(--color-text-primary)]">
            Join the agentic infrastructure waitlist
          </h3>
          <p className="max-w-md text-sm text-[var(--color-text-secondary)]">
            Get API keys when we open up. No spam — just one email when we&rsquo;re live.
          </p>
          <div className="mt-2 flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
