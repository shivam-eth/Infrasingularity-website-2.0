import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { supportedNetworks } from "@/content/networks";

export const metadata: Metadata = {
  title: "Networks",
  description:
    "50+ mainnet networks we operate validators, nodes, and RPC for — including Canton, Symbiotic, EigenLayer, Aztec, Starknet, Avail, Babylon, and more.",
  alternates: { canonical: "/networks" },
  openGraph: {
    title: "Supported Networks — InfraSingularity",
    description:
      "50+ mainnet networks including Canton, Symbiotic, EigenLayer, Aztec, Starknet, Avail, Babylon, Ethereum, Solana, and more.",
    url: "/networks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supported Networks — InfraSingularity",
    description:
      "50+ mainnet networks: Canton, Symbiotic, EigenLayer, Aztec, Starknet, Avail, Babylon, Ethereum, Solana, and more.",
  },
};

const categorized: { category: string; items: string[] }[] = [
  {
    category: "Restaking & Shared Security",
    items: ["Symbiotic", "EigenLayer", "Babylon", "Tanssi"],
  },
  {
    category: "Data Availability",
    items: ["Avail", "Eigenda", "Sunrise", "IRYS"],
  },
  {
    category: "L1 / L2",
    items: ["Canton", "Aztec", "Starknet", "Mezo", "Zk Verify"],
  },
  {
    category: "Infrastructure & Oracles",
    items: ["Redstone", "Automata"],
  },
];

// Map from name → rich data
const byName = Object.fromEntries(
  supportedNetworks.map((n) => [n.name, n])
);

// Role label colour
function roleCls(role?: string) {
  if (!role) return "text-[var(--color-text-muted)]";
  if (role === "Validator + RPC") return "text-[var(--color-accent)]";
  if (role === "Validator") return "text-[var(--color-accent-soft)]";
  return "text-[var(--color-text-muted)]";
}

export default function NetworksPage() {
  const total = supportedNetworks.length;

  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Networks"
          title="50+ mainnet networks. One operations team."
          sub="We run validators, operate nodes, and serve RPC across the networks below — partnering with the protocols themselves. Launching something new? Tell us."
        />

        <Container>
          {/* Summary strip */}
          <div className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] sm:grid-cols-4">
            {[
              { value: "52+",     label: "Total networks" },
              { value: "99.99%",  label: "Avg uptime" },
              { value: "0",       label: "Slashing events" },
              { value: "1,284",   label: "Active validators" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-1 bg-[var(--color-card)] px-5 py-4"
              >
                <div className="font-display text-[28px] font-light italic leading-none tracking-[-0.02em] text-[var(--color-accent)]">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Categorized grid */}
          <div className="space-y-14">
            {categorized.map((group) => (
              <div key={group.category}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                    {group.category}
                  </span>
                  <div className="h-px flex-1 bg-[var(--color-border-subtle)]" />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((name) => {
                    const net = byName[name];
                    return (
                      <div
                        key={name}
                        className="group relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 px-4 py-4 transition-all duration-200 hover:border-[var(--color-accent)]/30 hover:bg-[var(--color-elevated)]/60"
                      >
                        {/* Live dot */}
                        <span
                          aria-hidden
                          className="live-dot absolute right-4 top-4"
                        />

                        <div className="flex items-start gap-3">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]/60 transition-colors group-hover:bg-[var(--color-accent)]" />
                          <div className="min-w-0 flex-1">
                            <p className="font-display text-[15px] tracking-tight text-[var(--color-text-primary)] truncate">
                              {name}
                            </p>
                            {net?.role && (
                              <p className={`mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${roleCls(net.role)}`}>
                                {net.role}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Uptime stat */}
                        {net?.uptime && (
                          <div className="mt-3 flex items-baseline justify-between border-t border-[var(--color-border-subtle)] pt-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                              Uptime
                            </span>
                            <span className="font-mono text-[13px] tabular-nums text-[var(--color-signal-live)]">
                              {net.uptime}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-14 flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Showing {total} of 52+ networks we operate.{" "}
              <span className="text-[var(--color-text-muted)]">
                Full list and per-network SLA data available to counterparties on request.
              </span>
            </p>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-accent)]/30 px-4 py-2 text-sm text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)]/60 hover:bg-[var(--color-accent)]/5"
            >
              Request full data →
            </a>
          </div>
        </Container>

        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
