"use client";

import { useEffect, useRef, useState } from "react";

/**
 * BlocksTimeline — last N signed blocks, live-ish.
 *
 * Renders a single horizontal strip of 100 cells. Each cell is either
 * signed (violet fill) or missed (dim). New blocks push in from the
 * right every ~12s (Ethereum cadence), old ones shift out on the left.
 *
 * Seeded server-deterministic so hydration is clean. Reduced-motion
 * freezes at the seed.
 */

const CELLS = 100;

// Deterministic seed — same sequence every render. 99.99% signed.
function seedBlocks(n: number): boolean[] {
  const arr = new Array(n);
  // Pseudo-random-but-fixed pattern.
  for (let i = 0; i < n; i++) {
    // Miss about 1 in 1500 blocks.
    arr[i] = !(i === 17 || i === 58);
  }
  return arr;
}

export function BlocksTimeline() {
  const [blocks, setBlocks] = useState<boolean[]>(() => seedBlocks(CELLS));
  const [height, setHeight] = useState<number | null>(null);
  const raf = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeight(20_142_873);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tick = () => {
      setBlocks((prev) => {
        const next = prev.slice(1);
        next.push(Math.random() > 0.0007);
        return next;
      });
      setHeight((h) => (h === null ? h : h + 1));
    };

    let id: number | undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          id = window.setInterval(tick, 12_000) as unknown as number;
        } else {
          if (id !== undefined) { window.clearInterval(id); id = undefined; }
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) obs.observe(containerRef.current);

    return () => {
      obs.disconnect();
      if (id !== undefined) window.clearInterval(id);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const signedCount = blocks.filter(Boolean).length;

  return (
    <div ref={containerRef} className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 p-5">
      <div className="flex items-baseline justify-between">
        <div className="flex items-center gap-2">
          <span className="live-dot" aria-hidden />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
            Last 100 blocks · Ethereum
          </span>
        </div>
        <span className="font-mono tabular-nums text-[11px] text-[var(--color-text-secondary)]">
          {height?.toLocaleString() ?? "—"}
        </span>
      </div>

      <div className="mt-4 flex h-10 items-end gap-[2px]">
        {blocks.map((signed, i) => (
          <div
            key={i}
            title={signed ? "signed" : "missed"}
            className={`h-full flex-1 rounded-[1px] transition-colors ${
              signed
                ? "bg-[var(--color-accent)]/80"
                : "bg-[var(--color-signal-alert)]/80"
            }`}
            style={{
              opacity: 0.25 + 0.75 * (i / blocks.length),
            }}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        <span>
          signed <span className="text-[var(--color-text-secondary)]">{signedCount}</span> / 100
        </span>
        <span>cadence ~12s</span>
      </div>
    </div>
  );
}
