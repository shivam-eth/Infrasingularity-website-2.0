import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReportDownloadButton } from "@/components/report/ReportDownloadButton";

export const metadata: Metadata = {
  title: "2025 Annual Operations Report",
  description:
    "InfraSingularity's 2025 annual operations report — validator uptime, block signing performance, RPC latency, security posture, and the road ahead.",
  alternates: { canonical: "/report/2025" },
  openGraph: {
    title: "InfraSingularity — 2025 Annual Operations Report",
    description:
      "Validator uptime, block signing performance, RPC latency, security posture, and the road ahead.",
    type: "article",
  },
};

// ─── Data ────────────────────────────────────────────────────────────────────

const NETWORKS = [
  { name: "Ethereum",     role: "Validator + RPC",  uptime: "99.99%", keys: "HSM" },
  { name: "Solana",       role: "Validator + RPC",  uptime: "99.97%", keys: "HSM" },
  { name: "Cosmos Hub",   role: "Validator",         uptime: "99.99%", keys: "HSM" },
  { name: "Osmosis",      role: "Validator",         uptime: "99.98%", keys: "HSM" },
  { name: "Base",         role: "RPC",               uptime: "99.99%", keys: "—"   },
  { name: "Arbitrum",     role: "RPC",               uptime: "99.98%", keys: "—"   },
  { name: "Optimism",     role: "RPC",               uptime: "99.98%", keys: "—"   },
  { name: "Polygon",      role: "Validator + RPC",   uptime: "99.96%", keys: "HSM" },
  { name: "Avalanche",    role: "Validator + RPC",   uptime: "99.97%", keys: "HSM" },
  { name: "BNB Chain",    role: "Validator + RPC",   uptime: "99.97%", keys: "HSM" },
  { name: "Near",         role: "Validator",          uptime: "99.99%", keys: "HSM" },
  { name: "Aptos",        role: "Validator + RPC",   uptime: "99.98%", keys: "HSM" },
  { name: "Sui",          role: "Validator + RPC",   uptime: "99.99%", keys: "HSM" },
  { name: "Celestia",     role: "Validator",          uptime: "99.99%", keys: "HSM" },
  { name: "Starknet",     role: "RPC",               uptime: "99.97%", keys: "—"   },
  { name: "zkSync Era",   role: "RPC",               uptime: "99.96%", keys: "—"   },
];

const REGIONS = [
  { name: "US — West",       p50: "34ms", p95: "71ms"  },
  { name: "US — Central",    p50: "29ms", p95: "62ms"  },
  { name: "US — East",       p50: "31ms", p95: "68ms"  },
  { name: "EU — West",       p50: "33ms", p95: "70ms"  },
  { name: "EU — Central",    p50: "28ms", p95: "59ms"  },
  { name: "EU — North",      p50: "41ms", p95: "84ms"  },
  { name: "SA — East",       p50: "52ms", p95: "108ms" },
  { name: "ME — Central",    p50: "49ms", p95: "97ms"  },
  { name: "AP — South",      p50: "47ms", p95: "96ms"  },
  { name: "AP — Southeast",  p50: "38ms", p95: "79ms"  },
  { name: "AP — Northeast",  p50: "42ms", p95: "88ms"  },
  { name: "AP — Oceania",    p50: "44ms", p95: "91ms"  },
];

const SECURITY_ITEMS = [
  { label: "SOC 2 Type II",        status: "Audited",       note: "Annual audit, renewed Q1 2025" },
  { label: "HSM key custody",       status: "All networks",  note: "No private keys in software at rest" },
  { label: "Signer isolation",      status: "Enforced",      note: "No shared signers across networks" },
  { label: "Multi-region failover", status: "Active",        note: "Automatic, sub-60s failover" },
  { label: "Slashing incidents",    status: "0",             note: "Across all networks, all time" },
  { label: "Key rotation",          status: "Annual",        note: "Zero downtime rotation procedure" },
  { label: "Incident response",     status: "< 15 min",      note: "Median time-to-acknowledge, 2025" },
  { label: "On-call coverage",      status: "24 / 7 / 365",  note: "Human engineer, no automated-only tier" },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ReportPage() {
  return (
    <>
      {/* Navbar hidden on print */}
      <div className="print:hidden">
        <Navbar />
      </div>

      <main
        id="main"
        className="mx-auto max-w-[860px] px-6 pb-24 pt-28 print:px-0 print:pt-0 print:pb-0 print:max-w-none"
      >
        {/* ── Cover ───────────────────────────────────────────────────── */}
        <section className="relative mb-20 border-b border-[var(--color-border-subtle)] pb-16 print:mb-12 print:pb-8 print:border-b-[#e2ddd4]">
          {/* Brass rule */}
          <div className="mb-8 h-[1px] w-16 bg-[var(--color-accent)] print:bg-[#9B7FE8]" />

          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--color-text-muted)] print:text-[#9A948A]">
                Annual Operations Report
              </p>
              <h1 className="mt-3 font-display text-[clamp(52px,8vw,96px)] font-light italic leading-[1.0] tracking-[-0.02em] text-[var(--color-text-primary)] print:text-[#1a1714]">
                2025
              </h1>
              <p className="mt-4 max-w-lg text-[17px] leading-[1.65] text-[var(--color-text-secondary)] print:text-[#4a4540]">
                A public record of how InfraSingularity operated validator
                and RPC infrastructure across 52 mainnet networks — uptime,
                signing performance, security posture, and the infrastructure
                we&apos;re building for the agent economy.
              </p>
            </div>

            {/* Cover stats — 3-up */}
            <div className="hidden shrink-0 flex-col gap-6 sm:flex print:flex">
              {[
                { label: "Networks", value: "52" },
                { label: "Uptime SLA", value: "99.99%" },
                { label: "Slashing", value: "0" },
              ].map((s) => (
                <div key={s.label} className="text-right">
                  <div className="font-display text-[36px] font-light italic leading-none tracking-[-0.02em] text-[var(--color-accent)] print:text-[#9B7FE8]">
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] print:text-[#9A948A]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Print-only date */}
          <p className="mt-8 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A948A] print:block">
            Published April 2025 · infrasingularity.com
          </p>
        </section>

        {/* ── Download CTA (web only) ──────────────────────────────────── */}
        <div className="mb-16 flex items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/50 px-5 py-4 print:hidden">
          <div className="flex-1">
            <p className="text-[13px] text-[var(--color-text-secondary)]">
              Read online or save as a PDF — use your browser&apos;s print dialog
              and choose{" "}
              <span className="text-[var(--color-text-primary)]">
                &ldquo;Save as PDF&rdquo;
              </span>
              . The print stylesheet removes navigation and formats for A4/Letter.
            </p>
          </div>
          <ReportDownloadButton />
        </div>

        {/* ── Letter from Operations ───────────────────────────────────── */}
        <Section eyebrow="§ 01" title="Letter from the operations team">
          <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            <p>
              In 2025 we operated across 52 mainnet networks without a single
              slashing event. That sentence is the whole report — everything
              else is proof.
            </p>
            <p>
              Infrastructure at this layer is not glamorous work. It is
              disciplined engineering: signer isolation, deterministic failover,
              HSM custody, on-call rotations staffed by humans, and the kind of
              culture that treats a single missed block as a learning event, not
              a rounding error.
            </p>
            <p>
              This year we added 14 networks, completed our annual SOC 2 Type II
              audit, reduced median RPC p50 to{" "}
              <Stat>37ms globally</Stat>, and
              began private beta for our agentic infrastructure — a single
              endpoint that accepts intent, resolves pricing, signs under scoped
              authority, and settles on-chain in one round trip.
            </p>
            <p>
              The networks we run are not our product. Our product is the
              operations team behind them — and the judgment it takes to build
              infrastructure that protocols can treat as a dependency rather than
              a variable.
            </p>
            <p className="font-display text-[17px] italic text-[var(--color-text-primary)] print:text-[#1a1714]">
              — InfraSingularity Operations
            </p>
          </div>
        </Section>

        {/* ── By the numbers ───────────────────────────────────────────── */}
        <Section eyebrow="§ 02" title="2025 by the numbers">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] sm:grid-cols-3 print:grid-cols-3 print:border-[#e2ddd4] print:bg-[#e2ddd4]">
            {[
              { value: "52",      label: "Mainnet networks",      note: "operated continuously" },
              { value: "99.99%",  label: "Validator uptime",      note: "trailing 365-day average" },
              { value: "0",       label: "Slashing incidents",    note: "all networks, all time" },
              { value: "1,284",   label: "Active validators",     note: "across all networks" },
              { value: "37ms",    label: "RPC median p50",        note: "global, current hour" },
              { value: "12",      label: "RPC regions",           note: "3 continents" },
              { value: "< 15min", label: "Incident response",     note: "median time-to-acknowledge" },
              { value: "24 / 7",  label: "Human on-call",         note: "no automated-only tier" },
              { value: "SOC 2",   label: "Type II certified",     note: "annual audit, renewed Q1" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-1 bg-[var(--color-card)] p-5 print:bg-white"
              >
                <div className="font-display text-[32px] font-light italic leading-none tracking-[-0.02em] text-[var(--color-accent)] print:text-[#9B7FE8]">
                  {s.value}
                </div>
                <div className="mt-1 text-[13px] font-medium text-[var(--color-text-primary)] print:text-[#1a1714]">
                  {s.label}
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)] print:text-[#9A948A]">
                  {s.note}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Network Coverage ─────────────────────────────────────────── */}
        <Section eyebrow="§ 03" title="Network coverage">
          <p className="mb-6 text-[14px] leading-[1.65] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            Representative sample of 16 networks from the 52 we operated in
            2025. Uptime is computed as{" "}
            <code className="rounded bg-[var(--color-elevated)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-text-primary)] print:bg-[#f5f2ec] print:text-[#1a1714]">
              signed_blocks / scheduled_blocks
            </code>{" "}
            over the trailing 365-day window.
          </p>

          <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] print:border-[#e2ddd4]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)] font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] print:bg-[#f5f2ec] print:text-[#9A948A] print:border-[#e2ddd4]">
                  <Th>Network</Th>
                  <Th>Role</Th>
                  <Th right>Uptime</Th>
                  <Th right>Key custody</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)] print:divide-[#e2ddd4]">
                {NETWORKS.map((n) => (
                  <tr
                    key={n.name}
                    className="bg-[var(--color-card)] text-[13px] transition-colors hover:bg-[var(--color-elevated)]/60 print:bg-white"
                  >
                    <td className="px-4 py-3 font-display text-[14px] tracking-tight text-[var(--color-text-primary)] print:text-[#1a1714]">
                      {n.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[var(--color-text-muted)] print:text-[#9A948A]">
                      {n.role}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[13px] tabular-nums text-[var(--color-signal-live)] print:text-[#2d7a56]">
                      {n.uptime}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[11px] text-[var(--color-text-secondary)] print:text-[#4a4540]">
                      {n.keys}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── RPC Latency ──────────────────────────────────────────────── */}
        <Section eyebrow="§ 04" title="Regional RPC latency">
          <p className="mb-6 text-[14px] leading-[1.65] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            Median and tail latency across our 12 RPC regions. Measured every
            60 seconds from synthetic clients against production endpoints.
            Numbers are 2025 annual averages.
          </p>

          <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] print:border-[#e2ddd4]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)] font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] print:bg-[#f5f2ec] print:text-[#9A948A] print:border-[#e2ddd4]">
                  <Th>Region</Th>
                  <Th right>p50</Th>
                  <Th right>p95</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)] print:divide-[#e2ddd4]">
                {REGIONS.map((r) => (
                  <tr
                    key={r.name}
                    className="bg-[var(--color-card)] text-[13px] transition-colors hover:bg-[var(--color-elevated)]/60 print:bg-white"
                  >
                    <td className="px-4 py-3 font-display text-[14px] tracking-tight text-[var(--color-text-primary)] print:text-[#1a1714]">
                      {r.name}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--color-text-primary)] print:text-[#1a1714]">
                      {r.p50}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--color-text-secondary)] print:text-[#4a4540]">
                      {r.p95}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── Security ─────────────────────────────────────────────────── */}
        <Section eyebrow="§ 05" title="Security posture">
          <p className="mb-6 text-[14px] leading-[1.65] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            Security is not a feature we ship on top of infrastructure. It is
            the infrastructure. Every item below is enforced in production
            across all networks we operate.
          </p>

          <div className="space-y-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] print:border-[#e2ddd4]">
            {SECURITY_ITEMS.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-start justify-between gap-6 px-5 py-4 text-[13px] print:bg-white ${
                  i % 2 === 0
                    ? "bg-[var(--color-card)]"
                    : "bg-[var(--color-elevated)]/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-signal-live)] print:text-[#2d7a56]">
                    ✓
                  </span>
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)] print:text-[#1a1714]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)] print:text-[#9A948A]">
                      {item.note}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[var(--color-accent)] print:text-[#9B7FE8]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Agentic Infrastructure ───────────────────────────────────── */}
        <Section eyebrow="§ 06" title="Agentic infrastructure">
          <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            <p>
              The next major compute surface is not a browser. It is an
              autonomous agent — a program that operates on behalf of a user,
              executes complex multi-step workflows, and transacts on-chain
              without human confirmation at every step.
            </p>
            <p>
              Agents don&apos;t hold private keys. They don&apos;t watch
              dashboards. They need one endpoint that accepts intent, resolves
              routing and pricing, signs under scoped authority, and settles
              the transaction on-chain — in a single round trip.
            </p>
            <p>
              In 2025 we entered private beta with our first agentic RPC
              endpoint. The Atlas demo — a 50,000 USDC → wETH swap on Base —
              executes in a single{" "}
              <code className="rounded bg-[var(--color-elevated)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-text-primary)] print:bg-[#f5f2ec] print:text-[#1a1714]">
                POST /v1/intents
              </code>{" "}
              call where the legacy approach required 9 separate JSON-RPC
              calls with manual error handling between each.
            </p>
            <p>
              We expect this to be the majority of our transaction volume
              within 24 months.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3">
            {[
              { value: "214ms", label: "Round-trip latency", note: "intent → settlement, median" },
              { value: "1 call", label: "API surface", note: "vs 9 legacy JSON-RPC calls" },
              { value: "Beta",   label: "Status",      note: "waitlist open at /agentic" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 p-4 print:border-[#e2ddd4] print:bg-white"
              >
                <div className="font-display text-[28px] font-light italic leading-none tracking-[-0.02em] text-[var(--color-accent)] print:text-[#9B7FE8]">
                  {s.value}
                </div>
                <div className="mt-2 text-[13px] font-medium text-[var(--color-text-primary)] print:text-[#1a1714]">
                  {s.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--color-text-muted)] print:text-[#9A948A]">
                  {s.note}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Year ahead ───────────────────────────────────────────────── */}
        <Section eyebrow="§ 07" title="The year ahead">
          <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--color-text-secondary)] print:text-[#4a4540]">
            <p>
              In 2026 we will expand validator coverage to 75 mainnet networks,
              open our agentic RPC endpoint to general availability, and publish
              our first per-network operational case studies — real numbers, no
              anonymisation.
            </p>
            <p>
              We are also building the settlement layer — metered payments,
              agent-to-agent invoicing, and the on-chain accounting primitives
              the autonomous economy will need when agents transact at scale.
            </p>
            <p>
              If you are building a network, scaling infrastructure, or shipping
              the first autonomous agent, the operations desk is open.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
            <a
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-sm font-medium tracking-tight text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-soft)]"
            >
              Talk to the operations desk
            </a>
            <a
              href="/agentic#waitlist"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] px-6 text-sm text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
            >
              Join the agentic waitlist
            </a>
          </div>

          {/* Print-only contact */}
          <p className="mt-6 hidden text-[13px] text-[#4a4540] print:block">
            Contact:{" "}
            <span className="text-[#1a1714]">contact@infrasingularity.com</span>
            {" "}· infrasingularity.com
          </p>
        </Section>

        {/* ── Methodology ──────────────────────────────────────────────── */}
        <section className="mt-16 border-t border-[var(--color-border-subtle)] pt-8 print:border-[#e2ddd4]">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] print:text-[#9A948A]">
            Methodology
          </p>
          <p className="mt-3 max-w-2xl text-[12px] leading-[1.65] text-[var(--color-text-muted)] print:text-[#9A948A]">
            Uptime is computed as <code className="font-mono">signed_blocks / scheduled_blocks</code> over
            a trailing 365-day window per network. RPC latency is measured every 60 seconds from
            synthetic clients in each region against our production endpoints. Anomalies{" "}
            &gt;&nbsp;3σ from baseline open an incident and are logged in our internal SLA tracker.
            Raw data is available to counterparties under NDA.
            This report reflects operations as of April 2025.
          </p>
        </section>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>

      {/* ── Print stylesheet ───────────────────────────────────────────── */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 18mm 20mm;
          }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          body { background: white !important; color: #1a1714 !important; font-size: 13px; }
          .live-dot { display: none; }
          section { page-break-inside: avoid; }
          h2 { page-break-after: avoid; }
          tr { page-break-inside: avoid; }
        }
      `}</style>
    </>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16 print:mb-10 print:page-break-inside-avoid">
      <div className="mb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--color-accent)] print:text-[#9B7FE8]">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-[28px] font-light italic leading-[1.1] tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-[34px] print:text-[#1a1714] print:text-[28px]">
          {title}
        </h2>
        <div className="mt-3 h-[1px] w-8 bg-[var(--color-accent)]/40 print:bg-[#9B7FE8]" />
      </div>
      {children}
    </section>
  );
}

function Th({
  children,
  right,
}: {
  children: React.ReactNode;
  right?: boolean;
}) {
  return (
    <th
      className={`px-4 py-2.5 font-normal ${right ? "text-right" : ""}`}
    >
      {children}
    </th>
  );
}

function Stat({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[var(--color-accent)] print:text-[#9B7FE8]">
      {children}
    </span>
  );
}
