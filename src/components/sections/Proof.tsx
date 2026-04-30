"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { proof } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const COLS = ["validator", "node", "rpc", "cluster"] as const;
const COL_LABELS: Record<(typeof COLS)[number], string> = {
  validator: "Validator",
  node: "Node",
  rpc: "RPC",
  cluster: "Cluster",
};

export function Proof() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.04 });

  return (
    <section ref={rootRef} id="proof" className="relative py-20 md:py-24">
      <Container>
        <div className="max-w-2xl">
          <div data-reveal>
            <SectionMarker number="07" label="Proof" tone="accent" />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl"
          >
            {proof.title}
          </h2>
          <p
            data-reveal
            className="mt-5 text-[17px] text-[var(--color-text-secondary)]"
          >
            {proof.sub}
          </p>
        </div>

        {/* Network × product grid — dense, terminal-style.
            Horizontal scroll on narrow viewports so all 4 product
            columns stay legible without shrinking. */}
        <div
          data-reveal
          className="mt-12 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 backdrop-blur-sm"
        >
          <div className="overflow-x-auto">
            <div className="min-w-[620px]">
              {/* Header row */}
              <div className="grid grid-cols-[1.6fr_0.7fr_repeat(4,0.7fr)] border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/60 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                <div>Network</div>
                <div>Category</div>
                {COLS.map((c) => (
                  <div key={c} className="text-center">
                    {COL_LABELS[c]}
                  </div>
                ))}
              </div>

              {/* Rows */}
              <div className="divide-y divide-[var(--color-border-subtle)]">
                {proof.rows.map((row) => (
                  <div
                    key={row.network}
                    data-reveal
                    className="grid grid-cols-[1.6fr_0.7fr_repeat(4,0.7fr)] items-center px-5 py-3 text-sm transition-colors hover:bg-[var(--color-elevated)]/40"
                  >
                    <div className="font-display tracking-tight text-[var(--color-text-primary)]">
                      {row.network}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                      {row.category}
                    </div>
                    {COLS.map((c) => {
                      const on = row[c];
                      return (
                        <div key={c} className="flex items-center justify-center">
                          {on ? (
                            <span
                              className="live-dot"
                              role="img"
                              aria-label={`${COL_LABELS[c]} operated · live`}
                            />
                          ) : (
                            <span
                              aria-label="Not operated"
                              className="block h-[2px] w-2.5 rounded-full bg-[var(--color-text-muted)]/40"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer row — density note */}
          <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/40 px-5 py-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            {proof.rows.length} of 50+ networks shown · full list under NDA
            <span className="ml-2 text-[var(--color-text-muted)]/60 md:hidden">· swipe →</span>
          </div>
        </div>

        {/* Pull quote */}
        <figure
          data-reveal
          className="mx-auto mt-16 max-w-3xl border-l-2 border-[var(--color-accent)]/50 pl-6"
        >
          <blockquote className="font-display text-xl leading-snug tracking-tight text-[var(--color-text-primary)] sm:text-2xl">
            &ldquo;{proof.quote.body}&rdquo;
          </blockquote>
          <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            — {proof.quote.name} · {proof.quote.role}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
