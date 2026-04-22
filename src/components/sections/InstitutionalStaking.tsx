"use client";

import { useRef } from "react";
import {
  Rocket,
  ShieldCheck,
  Handshake,
  Activity,
  KeyRound,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Button } from "@/components/ui/Button";
import { ValidatorDashboardMock } from "@/components/viz/ValidatorDashboardMock";
import { protocolOps as staking } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const icons = [Rocket, ShieldCheck, Handshake, Activity, KeyRound];

export function InstitutionalStaking() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.07 });

  return (
    <section
      ref={rootRef}
      id="protocol-validators"
      className="relative py-28 md:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <div data-reveal>
              <SectionMarker number="01" label="Validator Operations" tone="accent" />
            </div>
            <h2
              data-reveal
              className="mt-6 font-display text-4xl font-medium leading-[1.1] tracking-tight text-balance sm:text-5xl"
            >
              {staking.title}
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-xl text-[17px] text-[var(--color-text-secondary)]"
            >
              {staking.sub}
            </p>

            <ul className="mt-12 space-y-5">
              {staking.capabilities.map((cap, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li
                    key={cap.title}
                    data-reveal
                    className="group flex gap-4 rounded-[var(--radius-card)] border border-transparent p-3 transition-colors hover:border-[var(--color-border-subtle)] hover:bg-white/[0.02]"
                  >
                    <div className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card)]">
                      <Icon className="h-5 w-5 text-[var(--color-accent)]" />
                    </div>
                    <div>
                      <div className="font-display text-base font-medium tracking-tight">
                        {cap.title}
                      </div>
                      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        {cap.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              {staking.ctas.map((c) => (
                <Button key={c.href} href={c.href} variant={c.variant}>
                  {c.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Visual column (sticky on desktop) */}
          <div className="lg:col-span-5">
            <div data-reveal className="lg:sticky lg:top-28">
              <ValidatorDashboardMock />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
