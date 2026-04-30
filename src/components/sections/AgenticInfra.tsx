"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { Container } from "@/components/layout/Container";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const AgenticSwimLane = dynamic(
  () => import("@/components/viz/AgenticSwimLane").then((m) => ({ default: m.AgenticSwimLane })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[500px] animate-pulse rounded-[var(--radius-card)] bg-[var(--color-card)]/60" />
    ),
  }
);

const PRODUCTS = [
  {
    title: "Agentic RPC",
    status: "Live",
    desc: "Agents execute blockchain actions through abstracted endpoints. No gas math, no nonce management.",
  },
  {
    title: "Agent Payments API",
    status: "Beta",
    desc: "Pay-per-request infrastructure with microtransactions metered per execution.",
  },
  {
    title: "Agent-to-Agent",
    status: "Roadmap",
    desc: "Agents discover, negotiate, and transact autonomously with auditable settlement.",
  },
];

export function AgenticInfra() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section
      ref={rootRef}
      id="agentic"
      className="relative border-t border-[var(--color-border-subtle)] bg-black py-20 md:py-24"
    >
      <Container>
        {/* Section head */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-3xl">
            <div data-reveal className="mb-5 inline-flex items-center gap-2">
              <span className="rounded-full bg-[var(--color-text-primary)] px-2 py-[3px] font-mono text-[10px] font-medium uppercase tracking-[0.10em] text-[var(--color-accent-ink)]">
                New
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                Agentic infrastructure
              </span>
            </div>
            <h2
              data-reveal
              className="font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl"
            >
              Built for AI agents,{" "}
              <span className="text-[var(--color-text-muted)]">not just applications.</span>
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-2xl text-[17px] leading-[1.5] text-[var(--color-text-secondary)]"
            >
              Infrastructure primitives for autonomous agents: abstracted RPC,
              per-request payments, and agent-to-agent execution. Ready for
              software that transacts on its own.
            </p>
          </div>
          <div data-reveal className="group relative inline-flex">
            <button
              type="button"
              aria-disabled="true"
              title="Launching soon"
              className="inline-flex cursor-not-allowed items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] opacity-70 transition-all"
            >
              View agentic product
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <span
              role="tooltip"
              className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-card)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
            >
              Launching soon
            </span>
          </div>
        </div>

        {/* 3-up product strip */}
        <div
          data-reveal
          className="mb-10 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] md:grid-cols-3"
        >
          {PRODUCTS.map((p) => (
            <div key={p.title} className="bg-black p-7">
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="font-display text-[16px] font-medium tracking-tight text-[var(--color-text-primary)]">
                  {p.title}
                </h3>
                <span className="rounded-full border border-[var(--color-border-strong)] px-1.5 py-[2px] font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  {p.status}
                </span>
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--color-text-muted)]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Swim-lane sequence demo */}
        <div data-reveal>
          <AgenticSwimLane />
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            This runs against mainnet. The latencies are real.
          </p>
        </div>
      </Container>
    </section>
  );
}
