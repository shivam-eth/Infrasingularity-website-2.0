/**
 * LatencyMap — regional RPC latency board.
 *
 * A compact table of our 12 RPC regions with p50 / p95 latencies and
 * current status. Rendered server-side — zero JS.
 */

type Region = {
  name: string;
  code: string;
  p50: number; // ms
  p95: number; // ms
  status: "live" | "degraded";
};

const REGIONS: Region[] = [
  { name: "US — West (Oregon)",       code: "us-west-2",     p50: 34, p95: 71,  status: "live" },
  { name: "US — Central (Iowa)",      code: "us-central-1",  p50: 29, p95: 62,  status: "live" },
  { name: "US — East (N. Virginia)",  code: "us-east-1",     p50: 31, p95: 68,  status: "live" },
  { name: "SA — East (São Paulo)",    code: "sa-east-1",     p50: 52, p95: 108, status: "live" },
  { name: "EU — West (Ireland)",      code: "eu-west-1",     p50: 33, p95: 70,  status: "live" },
  { name: "EU — Central (Frankfurt)", code: "eu-central-1",  p50: 28, p95: 59,  status: "live" },
  { name: "EU — North (Stockholm)",   code: "eu-north-1",    p50: 41, p95: 84,  status: "live" },
  { name: "ME — Central (Dubai)",     code: "me-central-1",  p50: 49, p95: 97,  status: "live" },
  { name: "AP — South (Mumbai)",      code: "ap-south-1",    p50: 47, p95: 96,  status: "live" },
  { name: "AP — SE (Singapore)",      code: "ap-southeast-1",p50: 38, p95: 79,  status: "live" },
  { name: "AP — NE (Tokyo)",          code: "ap-northeast-1",p50: 42, p95: 88,  status: "live" },
  { name: "AP — Oceania (Sydney)",    code: "ap-southeast-2",p50: 44, p95: 91,  status: "live" },
];

export function LatencyMap() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60">
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/60 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
        <div className="flex items-center gap-2">
          <span className="live-dot" aria-hidden />
          <span>Regional RPC · 12 regions</span>
        </div>
        <span>p50 / p95 (ms)</span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[560px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--color-border-subtle)] font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              <th className="px-5 py-2.5 font-normal">Region</th>
              <th className="px-5 py-2.5 font-normal">Code</th>
              <th className="px-5 py-2.5 text-right font-normal">p50</th>
              <th className="px-5 py-2.5 text-right font-normal">p95</th>
              <th className="px-5 py-2.5 text-right font-normal">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-subtle)]">
            {REGIONS.map((r) => (
              <tr
                key={r.code}
                className="font-mono text-[12px] text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-elevated)]/40"
              >
                <td className="px-5 py-2.5 font-display text-[13px] tracking-tight text-[var(--color-text-primary)]">
                  {r.name}
                </td>
                <td className="px-5 py-2.5 text-[var(--color-text-muted)]">
                  {r.code}
                </td>
                <td className="px-5 py-2.5 text-right tabular-nums text-[var(--color-text-primary)]">
                  {r.p50}
                </td>
                <td className="px-5 py-2.5 text-right tabular-nums">
                  {r.p95}
                </td>
                <td className="px-5 py-2.5 text-right">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`inline-block h-1.5 w-1.5 rounded-full ${
                        r.status === "live"
                          ? "bg-[var(--color-signal-live)]"
                          : "bg-[var(--color-signal-alert)]"
                      }`}
                      aria-hidden
                    />
                    <span
                      className={`uppercase tracking-[0.18em] text-[10px] ${
                        r.status === "live"
                          ? "text-[var(--color-signal-live)]"
                          : "text-[var(--color-signal-alert)]"
                      }`}
                    >
                      {r.status}
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[var(--color-border-subtle)] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] sm:hidden">
        swipe to see all →
      </div>
    </div>
  );
}
