"use client";

/**
 * UptimeRings — grid of per-network uptime rings.
 *
 * Each ring is an SVG circle with a trailing arc representing last
 * 30-day uptime %. Seeded client-side for the demo; integrate with
 * real telemetry by swapping the `networks` data source.
 *
 * Performance: all SVG, no animation cost at rest. Rings render
 * statically — the faint brass pulse on the inner dot conveys
 * liveness without WebGL.
 */

type Ring = {
  network: string;
  uptime: number; // 0..1
  validators: number;
  blocks30d: string;
};

const NETWORKS: Ring[] = [
  { network: "Ethereum",    uptime: 0.99998, validators: 284, blocks30d: "221k" },
  { network: "Solana",      uptime: 0.99991, validators: 18,  blocks30d: "6.8M" },
  { network: "Base",        uptime: 0.99996, validators: 42,  blocks30d: "1.2M" },
  { network: "Avalanche",   uptime: 0.99995, validators: 64,  blocks30d: "950k" },
  { network: "Celestia",    uptime: 1.0,     validators: 12,  blocks30d: "390k" },
  { network: "EigenLayer",  uptime: 0.99994, validators: 88,  blocks30d: "—" },
  { network: "Symbiotic",   uptime: 0.99999, validators: 32,  blocks30d: "—" },
  { network: "Canton",      uptime: 0.99993, validators: 24,  blocks30d: "480k" },
  { network: "Starknet",    uptime: 0.99990, validators: 16,  blocks30d: "610k" },
  { network: "Aztec",       uptime: 0.99988, validators: 8,   blocks30d: "72k" },
  { network: "Babylon",     uptime: 1.0,     validators: 20,  blocks30d: "140k" },
  { network: "Avail",       uptime: 0.99997, validators: 14,  blocks30d: "210k" },
];

export function UptimeRings() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {NETWORKS.map((n) => (
        <NetworkRing key={n.network} data={n} />
      ))}
    </div>
  );
}

function NetworkRing({ data }: { data: Ring }) {
  const R = 26;
  const C = 2 * Math.PI * R;
  const dash = C * data.uptime;
  const gap = C - dash;

  const pct = (data.uptime * 100).toFixed(3);

  return (
    <div className="group flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 p-4 text-center transition-colors hover:border-[var(--color-accent)]/30">
      <div className="relative">
        <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden>
          {/* Base ring */}
          <circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke="var(--color-border-subtle)"
            strokeWidth="3"
          />
          {/* Uptime arc */}
          <circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeDasharray={`${dash} ${gap}`}
            strokeLinecap="round"
            transform="rotate(-90 36 36)"
          />
          {/* Center live dot */}
          <circle cx="36" cy="36" r="3" fill="var(--color-signal-live)">
            <animate
              attributeName="opacity"
              values="1;0.35;1"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>
      <div className="mt-3 font-display text-[14px] tracking-tight text-[var(--color-text-primary)]">
        {data.network}
      </div>
      <div className="mt-1 font-mono tabular-nums text-[11px] text-[var(--color-accent)]">
        {pct}%
      </div>
      <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        {data.validators} vals · {data.blocks30d}
      </div>
    </div>
  );
}
