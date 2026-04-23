"use client";

import { useState } from "react";
import { agentic } from "@/content/copy";

/**
 * LegacyStackCompare — "One call. Or nine."
 *
 * Side-by-side comparison: the legacy stack an agent would normally
 * orchestrate vs. a single POST /v1/intents to our agentic endpoint.
 * This is the technical-buyer "aww" — the comparison nobody else ships.
 *
 * A small segmented toggle swaps the active side. Both are always
 * visible on desktop; the toggle primarily exists to let mobile
 * viewers focus one side at a time.
 */
export function LegacyStackCompare() {
  const [active, setActive] = useState<"legacy" | "ours">("ours");

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70">
      {/* Header + mobile toggle */}
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/60 px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          One call. Or nine.
        </div>
        <div className="flex items-center gap-1 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-card)] p-0.5 md:hidden">
          <button
            type="button"
            onClick={() => setActive("legacy")}
            className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
              active === "legacy"
                ? "bg-[var(--color-border-strong)] text-[var(--color-text-primary)]"
                : "text-[var(--color-text-muted)]"
            }`}
          >
            Legacy
          </button>
          <button
            type="button"
            onClick={() => setActive("ours")}
            className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
              active === "ours"
                ? "bg-[var(--color-accent)]/20 text-[var(--color-accent)]"
                : "text-[var(--color-text-muted)]"
            }`}
          >
            Ours
          </button>
        </div>
      </div>

      {/* Body: stacked on mobile (one visible at a time), side-by-side md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Legacy column */}
        <div
          className={`border-[var(--color-border-subtle)] p-6 md:border-r ${
            active === "legacy" ? "block" : "hidden md:block"
          }`}
        >
          <div className="flex items-baseline justify-between">
            <div className="font-display text-[15px] tracking-tight text-[var(--color-text-secondary)]">
              Legacy stack
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-signal-alert)]">
              9 calls · ~1.8s
            </div>
          </div>

          <ol className="mt-5 space-y-2">
            {agentic.legacyCalls.map((call, i) => (
              <li
                key={i}
                className="flex items-center gap-3 font-mono text-[12px] text-[var(--color-text-muted)]"
              >
                <span className="flex h-5 w-5 flex-none items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] text-[10px] tabular-nums text-[var(--color-text-muted)]">
                  {i + 1}
                </span>
                <span className="truncate">{call}</span>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-[13px] leading-snug text-[var(--color-text-muted)]">
            Every call is a round trip. Every retry is manual. Every nonce
            collision is a support ticket.
          </p>
        </div>

        {/* Ours column */}
        <div
          className={`p-6 ${active === "ours" ? "block" : "hidden md:block"}`}
        >
          <div className="flex items-baseline justify-between">
            <div className="font-display text-[15px] tracking-tight text-[var(--color-text-primary)]">
              InfraSingularity
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
              1 call · {agentic.ours.latencyMs} ms
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <div className="flex items-center gap-3 font-mono text-[12px]">
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-md border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 text-[10px] tabular-nums text-[var(--color-accent)]">
                1
              </span>
              <span className="text-[var(--color-text-primary)]">
                {agentic.ours.label}
              </span>
            </div>

            {/* Filler ghost rows — visual weight-match with legacy column */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                aria-hidden
                className="flex items-center gap-3 opacity-40"
              >
                <span className="h-5 w-5 flex-none rounded-md border border-dashed border-[var(--color-border-subtle)]" />
                <span className="h-[2px] flex-1 rounded-full bg-[var(--color-border-subtle)]" />
              </div>
            ))}
          </div>

          <p className="mt-5 text-[13px] leading-snug text-[var(--color-text-secondary)]">
            {agentic.ours.body} Nonce, gas, retries, and chain selection happen
            on our side. Your agent never holds a private key.
          </p>
        </div>
      </div>
    </div>
  );
}
