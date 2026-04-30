"use client";

import { useRef } from "react";
import { Building2, Boxes, Code2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { builtFor } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const icons = [Building2, Boxes, Code2];

export function BuiltFor() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.1 });

  return (
    <section
      ref={rootRef}
      id="built-for"
      className="relative py-20 md:py-24"
    >
      <Container>
        <div data-reveal className="flex justify-center">
          <SectionMarker number="05" label="Built For" tone="accent" />
        </div>
        <h2
          data-reveal
          className="mx-auto mt-6 max-w-3xl text-center font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl"
        >
          {builtFor.title}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {builtFor.segments.map((s, i) => {
            const Icon = icons[i];
            return (
              <div key={s.audience} data-reveal className="h-full">
                <Card glow className="flex h-full flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-gradient-to-b from-white/[0.04] to-transparent">
                    <Icon className="h-5 w-5 text-[var(--color-accent)]" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-medium tracking-tight">
                    {s.audience}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                    {s.descriptor}
                  </div>

                  <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
                    {s.problem}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-5">
                    {s.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 h-1 w-1 flex-none rounded-full bg-[var(--color-accent)]/70"
                        />
                        {o}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex-1" />
                  <div className="pt-2">
                    <Button href={s.cta.href} variant="secondary" icon>
                      {s.cta.label}
                    </Button>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
