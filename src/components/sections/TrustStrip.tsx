"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { StatCounter } from "@/components/ui/StatCounter";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { trust, partnerBadges } from "@/content/copy";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, BadgeCheck, Layers } from "lucide-react";

const badgeIcons = [BadgeCheck, Layers, ShieldCheck];
import { supportedNetworks } from "@/content/networks";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

/**
 * Live Network Status strip. Replaces the generic "trusted by" block with a
 * numeric readout an institutional reader can anchor on: uptime, latency,
 * slashing events, with a link back to the source of truth.
 */
export function TrustStrip() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08, y: 20 });

  return (
    <section
      ref={rootRef}
      aria-label="Live network status"
      className="relative pt-14 pb-6 md:pt-16 md:pb-8"
    >
      <Container>
        {/* Live metrics — numeric, mono, tabular. Reads like a terminal. */}
        <div
          data-reveal
          className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/70 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
            <div className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-trust)] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent-trust)]" />
              </span>
              <span>{trust.eyebrow}</span>
            </div>
            {/* <a
              href="https://status.infrasingularity.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-text-primary)]"
            >
              status.infrasingularity.com ↗
            </a> */}
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--color-border-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {trust.metrics.map((m) => (
              <div
                key={m.label}
                data-reveal
                className="flex flex-col gap-2 p-8 text-center"
              >
                <div className="font-display text-4xl font-medium tabular-nums tracking-tight sm:text-5xl">
                  <StatCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals ?? 0}
                  />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {trust.footnote && (
          <p
            data-reveal
            className="mt-4 text-center text-[11px] leading-relaxed text-[var(--color-text-muted)]"
          >
            {trust.footnote}
          </p>
        )}

        {/* Partner & compliance badges — institutional trust signals */}
        <div
          data-reveal
          className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {partnerBadges.map((b, i) => {
            const Icon = badgeIcons[i % badgeIcons.length];
            const isExternal = b.href?.startsWith("http");
            const isWide = b.logoAspect === "wide";
            const inner = (
              <div className="group flex h-full items-start gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 p-4 transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-elevated)]">
                <div
                  className={`flex h-9 flex-none items-center justify-center overflow-hidden rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/70 ${
                    isWide ? "w-24 px-2" : "w-9"
                  }`}
                >
                  {b.logo ? (
                    <Image
                      src={b.logo}
                      alt={`${b.label} logo`}
                      width={isWide ? 1432 : 100}
                      height={isWide ? 369 : 100}
                      style={{ width: "auto", height: "auto" }}
                      className={`object-contain ${
                        isWide ? "h-5 max-w-full" : "max-h-5 max-w-5"
                      }`}
                    />
                  ) : (
                    <Icon className="h-4 w-4 text-[var(--color-accent)]" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[13px] font-medium tracking-tight text-[var(--color-text-primary)]">
                    {b.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                    {b.sub}
                  </div>
                </div>
              </div>
            );
            if (!b.href) return <div key={b.label}>{inner}</div>;
            return isExternal ? (
              <a
                key={b.label}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${b.label} — opens in a new tab`}
              >
                {inner}
              </a>
            ) : (
              <Link key={b.label} href={b.href}>
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Customer logos — supporting proof, lower visual weight */}
        <div data-reveal className="mt-12 flex flex-col items-center gap-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
            Running validators across
          </div>
          <div className="w-full">
            <LogoMarquee items={supportedNetworks} />
          </div>
        </div>
      </Container>
    </section>
  );
}
