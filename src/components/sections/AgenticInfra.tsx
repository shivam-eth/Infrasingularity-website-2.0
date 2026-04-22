"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Badge } from "@/components/ui/Badge";
import { AgenticFlow } from "@/components/viz/AgenticFlow";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { agentic } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

export function AgenticInfra() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section
      ref={rootRef}
      id="agentic"
      className="relative overflow-hidden py-28 md:py-36"
    >
      {/* Warm ambient glow to differentiate this section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(255,122,89,0.14), transparent 60%)",
        }}
      />

      <Container>
        <div className="max-w-3xl">
          <div data-reveal>
            <SectionMarker number="02" label="Agentic Infrastructure" tone="agentic" />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl"
          >
            {agentic.title}
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-2xl text-[17px] text-[var(--color-text-secondary)]"
          >
            {agentic.sub}
          </p>
        </div>

        {/* Flow diagram */}
        <div data-reveal className="mt-14">
          <AgenticFlow />
        </div>

        {/* Product blocks */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {agentic.blocks.map((b) => (
            <div
              key={b.title}
              data-reveal
              className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 p-6 transition-colors hover:border-[var(--color-accent-agentic)]/30"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {b.title}
                </h3>
                <Badge tone={b.statusTone}>{b.status}</Badge>
              </div>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                {b.body}
              </p>
            </div>
          ))}
        </div>

        {/* Waitlist */}
        <div
          data-reveal
          className="mt-16 flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-accent-agentic)]/20 bg-[var(--color-accent-agentic)]/[0.03] p-8 text-center"
        >
          <Eyebrow tone="agentic">Early access</Eyebrow>
          <h3 className="font-display text-2xl font-medium tracking-tight">
            Join the agentic infrastructure waitlist
          </h3>
          <p className="max-w-md text-sm text-[var(--color-text-secondary)]">
            Get API keys when we open up. No spam — just one email when we're live.
          </p>
          <div className="mt-2 flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
