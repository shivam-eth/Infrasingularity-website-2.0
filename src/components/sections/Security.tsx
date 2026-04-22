"use client";

import { useRef } from "react";
import { ShieldCheck, Cpu, FileCheck2, ScrollText } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Button } from "@/components/ui/Button";
import { SlashingRail } from "@/components/viz/SlashingRail";
import { security } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const icons = [FileCheck2, Cpu, ShieldCheck, ScrollText];

export function Security() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section
      ref={rootRef}
      id="security"
      className="relative py-28 md:py-36"
    >
      <Container>
        <div className="max-w-2xl">
          <div data-reveal>
            <SectionMarker number="04" label="Security & Posture" tone="accent" />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl"
          >
            {security.title}
          </h2>
          <p
            data-reveal
            className="mt-5 text-[17px] text-[var(--color-text-secondary)]"
          >
            {security.sub}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] md:grid-cols-2 lg:grid-cols-4">
          {security.blocks.map((b, i) => {
            const Icon = icons[i];
            return (
              <div
                key={b.label}
                data-reveal
                className="group relative flex flex-col gap-3 bg-[var(--color-card)] p-6 transition-colors hover:bg-[var(--color-elevated)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/70">
                    <Icon className="h-5 w-5 text-[var(--color-accent)]" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-1 font-display text-[15px] font-medium tracking-tight">
                  {b.label}
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {b.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive slashing-condition rail — the trust-ceiling content */}
        <div data-reveal className="mt-16">
          <SlashingRail />
        </div>

        <div data-reveal className="mt-10">
          <Button href={security.cta.href} variant="secondary" icon>
            {security.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
