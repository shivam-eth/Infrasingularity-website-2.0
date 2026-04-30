"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { Container } from "@/components/layout/Container";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

const InfraVisual = dynamic(
  () => import("@/components/viz/InfraVisual").then((m) => ({ default: m.InfraVisual })),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 animate-pulse bg-[var(--color-card)]" />,
  }
);

type Variant = "validator" | "naas" | "rpc" | "cluster";

const PRODUCTS: {
  tag: string;
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  visual: Variant;
  href: string;
}[] = [
  {
    tag: "01",
    title: "Validator Infrastructure",
    tagline: "Operate validators like Google operates clusters.",
    desc: "Multi-region validator operations with automatic failover and hardware-backed signing. Zero ops team required on your side.",
    points: ["99.99% uptime SLA", "Automatic failover", "HSM-backed signing", "Per-chain tuning"],
    visual: "validator",
    href: "/validator",
  },
  {
    tag: "02",
    title: "Node-as-a-Service",
    tagline: "50 chains. One endpoint. No 3am pages.",
    desc: "Full nodes, archive nodes, and indexers across 50+ networks. Pay only for what you use.",
    points: ["50+ networks", "Archive support", "Webhooks & subs", "SLA-backed"],
    visual: "naas",
    href: "/naas",
  },
  {
    tag: "03",
    title: "RPC Infrastructure",
    tagline: "The closest edge to every user you have.",
    desc: "Dedicated and shared RPC with request-level routing. Sub-100ms reads from the nearest edge.",
    points: ["Dedicated tier", "Shared pool", "Geo routing", "WebSocket + HTTP"],
    visual: "rpc",
    href: "/rpc",
  },
  {
    tag: "04",
    title: "Dedicated Clusters",
    tagline: "Rent the cluster. Own the tenancy.",
    desc: "Isolated, multi-region clusters with auto-scaling and private networking. For teams with capacity or compliance needs.",
    points: ["Multi-region", "Auto-scaling", "Private networking", "Isolated capacity"],
    visual: "cluster",
    href: "/clusters",
  },
];

export function InfraPlatform() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section
      ref={rootRef}
      id="infrastructure"
      className="relative border-t border-[var(--color-border-subtle)] py-20 md:py-24"
    >
      <Container>
        {/* Section head — eyebrow + headline + lead */}
        <div className="mb-14 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <div
              data-reveal
              className="mb-5 inline-flex items-center font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]"
            >
              <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-text-primary)] align-middle" />
              Infrastructure platform
            </div>
            <h2
              data-reveal
              className="max-w-3xl font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl"
            >
              Infrastructure as products,{" "}
              <span className="text-[var(--color-text-muted)]">not services.</span>
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-xl text-[17px] leading-[1.5] text-[var(--color-text-secondary)]"
            >
              Four composable products with a shared SLA, shared billing, and a shared
              control plane. Start with one, scale into all of them.
            </p>
          </div>
        </div>

        {/* Two-up product grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article
              key={p.tag}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              {/* Visual — schematic illustration in dark band */}
              <div className="relative h-[220px] overflow-hidden border-b border-[var(--color-border-subtle)] bg-black">
                <InfraVisual variant={p.visual} />
                {/* dotted overlay gives every visual the same texture floor */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 dotted-bg opacity-40"
                />
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-7">
                <div className="mb-1.5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[19px] font-medium leading-tight tracking-tight text-[var(--color-text-primary)]">
                    {p.title}
                  </h3>
                  <span className="flex-none font-mono text-[11px] text-[var(--color-text-faint)]">
                    {p.tag}
                  </span>
                </div>

                <p className="text-[14px] font-medium leading-snug text-[var(--color-text-primary)]">
                  {p.tagline}
                </p>
                <p className="mt-3 text-[14px] leading-[1.5] text-[var(--color-text-muted)]">
                  {p.desc}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {p.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2 text-[13px] text-[var(--color-text-secondary)]"
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="flex-none">
                        <path d="M2 5l2 2 4-5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                      </svg>
                      {pt}
                    </div>
                  ))}
                </div>

                <Link
                  href={p.href}
                  className="mt-[22px] inline-flex items-center gap-1.5 text-[13px] text-[var(--color-text-secondary)] transition-all hover:gap-2.5 hover:text-[var(--color-text-primary)]"
                >
                  Learn more
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
