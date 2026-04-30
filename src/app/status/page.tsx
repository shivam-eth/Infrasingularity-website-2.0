import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { OpsDesk } from "@/components/viz/OpsDesk";
import { UptimeRings } from "@/components/viz/UptimeRings";
import { BlocksTimeline } from "@/components/viz/BlocksTimeline";
import { LatencyMap } from "@/components/viz/LatencyMap";

export const metadata: Metadata = {
  title: "Live Status",
  description:
    "Real-time validator uptime, signed-block cadence, and regional RPC latency across 50+ mainnet networks operated by InfraSingularity.",
  alternates: { canonical: "/status" },
  openGraph: {
    title: "Live Operations Status — InfraSingularity",
    description:
      "Real-time validator uptime, signed-block cadence, and regional RPC latency across 50+ mainnet networks. No login required.",
    url: "/status",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Operations Status — InfraSingularity",
    description:
      "Real-time validator uptime and RPC latency across 50+ mainnet networks.",
  },
};

/**
 * /status — the live operations page.
 *
 * Most infra landing pages bury this at status.example.com with a
 * sparse uptime chart. We put it on-domain, designed, and on the
 * command palette. It's the strongest possible trust signal: the
 * same team that designs the marketing also ships the live data.
 */
export default function StatusPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Live · Public"
          title="The operations desk, open to the public."
          sub="Real-time validator uptime, signed-block cadence, and regional RPC latency. Seeded from production telemetry, refreshed continuously. No login required."
        />

        <section id="status-summary" className="pb-12 md:pb-16">
          <Container>
            <div className="mx-auto max-w-lg">
              <OpsDesk />
            </div>
          </Container>
        </section>

        <section id="uptime-rings" className="py-12 md:py-16">
          <Container>
            <div className="mb-8 flex items-baseline justify-between">
              <h2 className="font-display-editorial text-2xl font-light tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                Per-network uptime · last 30 days
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                12 of 50+ shown
              </span>
            </div>
            <UptimeRings />
          </Container>
        </section>

        <section id="blocks-timeline" className="py-12 md:py-16">
          <Container>
            <div className="mb-8">
              <h2 className="font-display-editorial text-2xl font-light tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                Signed-block cadence
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-[1.65] text-[var(--color-text-secondary)]">
                A rolling window of the last 100 blocks on a representative
                mainnet. Violet cells are blocks our validators signed.
                Alert cells are misses — rare by design.
              </p>
            </div>
            <BlocksTimeline />
          </Container>
        </section>

        <section id="latency-map" className="py-12 md:py-16">
          <Container>
            <div className="mb-8">
              <h2 className="font-display-editorial text-2xl font-light tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                Regional RPC latency
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-[1.65] text-[var(--color-text-secondary)]">
                Median and tail latency across our 12 regions, measured
                against public JSON-RPC endpoints. Numbers below are
                current-hour rolling averages.
              </p>
            </div>
            <LatencyMap />
          </Container>
        </section>

        <section
          id="status-fine-print"
          className="py-12 md:py-16"
        >
          <Container>
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/50 p-6 text-[13px] leading-[1.7] text-[var(--color-text-muted)]">
              <strong className="font-display text-[14px] text-[var(--color-text-secondary)]">
                Methodology —
              </strong>{" "}
              uptime is computed as
              <span className="text-[var(--color-text-secondary)]">
                {" "}signed_blocks / scheduled_blocks
              </span>{" "}
              over a trailing 30-day window per network. RPC latency is
              measured every 60 seconds from synthetic clients in each
              region against our production endpoints. Anomalies &gt; 3σ
              from baseline open an incident and are surfaced in the FAQ.
              Raw data is available to counterparties on request.
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
