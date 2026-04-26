"use client";

import { useEffect, useState } from "react";
import { hero } from "@/content/copy";

/**
 * Live operations telemetry panel — the hero's right column.
 *
 * Philosophy: this is the "aww" moment. A landing page that feels like
 * a live terminal, not a brochure. All values are seeded server-side
 * (stable LCP, no CLS) and the "last block" line increments gently on
 * the client to signal liveness.
 *
 * Respects prefers-reduced-motion (the ticker freezes on the seed value).
 */
export function OpsDesk() {
  const { telemetry } = hero;

  // Seed the "seconds ago" ticker deterministically to avoid hydration
  // mismatch. Start at 2s, creep upward, reset around 12s (average
  // block cadence across networks). The number is theatrical, not literal.
  const [secondsAgo, setSecondsAgo] = useState(2);
  const [networkIdx, setNetworkIdx] = useState(0);
  const networks = telemetry.tickerNetworks;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setSecondsAgo((s) => {
        const next = s >= 12 ? 1 : s + 1;
        // Rotate network every time the counter resets — signals multi-chain
        if (next === 1) setNetworkIdx((i) => (i + 1) % networks.length);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [networks.length]);

  return (
    <aside
      aria-label="Live operations telemetry"
      className="w-full rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/70 p-5 font-mono text-[12px] leading-relaxed backdrop-blur-sm"
    >
      {/* Header row */}
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <span className="live-dot" aria-hidden />
          <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
            {telemetry.heading}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          UTC
        </span>
      </div>

      {/* Metric rows */}
      <dl className="mt-3 space-y-2.5">
        {telemetry.rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4"
          >
            <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              {row.label}
            </dt>
            <dd
              className={`tabular-nums ${
                row.tone === "live"
                  ? "text-[var(--color-signal-live)]"
                  : "text-[var(--color-text-primary)]"
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Ticker row — gentle liveness signal */}
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-3">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          {telemetry.tickerLabel}
        </span>
        <span className="tabular-nums text-[var(--color-text-secondary)]">
          <span aria-live="polite">{secondsAgo}s</span>{" "}
          <span className="text-[var(--color-text-muted)]">ago ·</span>{" "}
          <span className="text-[var(--color-accent)]">
            {networks[networkIdx]}
          </span>
        </span>
      </div>
    </aside>
  );
}
