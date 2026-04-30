import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Security } from "@/components/sections/Security";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Security",
  description:
    "FIPS 140-2 L3 HSMs, slashing insurance, third-party audited operations, and public post-mortems. The security posture institutional risk teams can underwrite.",
  alternates: { canonical: "/security" },
  openGraph: {
    title: "Security Posture — InfraSingularity",
    description:
      "FIPS 140-2 L3 HSMs, slashing insurance, third-party audited operations, and public post-mortems. The security posture institutional risk teams can underwrite.",
    url: "/security",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Posture — InfraSingularity",
    description:
      "FIPS 140-2 L3 HSMs, slashing insurance, third-party audited operations, and public post-mortems.",
  },
};

const posture = [
  {
    label: "Audit & compliance",
    items: [
      "Security brief — available under NDA",
      "Penetration tests — annual, with remediation tracked publicly",
      "Access reviews — quarterly, with documented approvers",
    ],
  },
  {
    label: "Key custody",
    items: [
      "FIPS 140-2 Level 3 HSMs across three geographies",
      "Scoped signing policies — per-protocol, per-action, rate-limited",
      "Slash-protection journal replicated before any signer rotation",
    ],
  },
  {
    label: "Operational posture",
    items: [
      "24/7 on-call with named protocol engineers per network",
      "Sev-1 response time: under 10 minutes, median under 4",
      "Change management — dual-approval on all production pushes",
    ],
  },
  {
    label: "Incident transparency",
    items: [
      "Public post-mortems on every sev-1 in operating history",
      "Status page with raw uptime, not averages",
      "Customer-facing runbooks for all recoverable incident classes",
    ],
  },
];

const policies = [
  { title: "Security brief (PDF)", sub: "Full posture document — available under NDA", href: "/contact?type=security-brief" },
  { title: "Responsible disclosure", sub: "product@infrasingularity.com · PGP key on request", href: "mailto:product@infrasingularity.com" },
  { title: "Status page", sub: "Raw metrics, not averages", href: "https://status.infrasingularity.com" },
  { title: "Post-mortems", sub: "Every sev-1, published with root cause", href: "/contact?type=post-mortems" },
];

export default function SecurityPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Security & Posture"
          title="Security you can underwrite."
          sub="A full catalogue of the controls, audits, and incident transparency that let institutional risk teams green-light us as an operator."
        />

        {/* Reuse the homepage Security component — 4 proof blocks + SlashingRail */}
        <Security showSlashingRail />

        {/* Posture detail grid */}
        <section className="relative py-20 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] md:grid-cols-2">
              {posture.map((p) => (
                <div
                  key={p.label}
                  className="bg-[var(--color-card)] p-8"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    {p.label}
                  </div>
                  <ul className="mt-4 space-y-3">
                    {p.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-1 flex-none rounded-full bg-[var(--color-accent)]/70"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Policies / artifacts */}
        <section className="relative py-20 md:py-24">
          <Container>
            <h2 className="max-w-2xl font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Artifacts and policies
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {policies.map((p) => (
                <Link
                  key={p.title}
                  href={p.href}
                  className="group flex items-center justify-between rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 p-5 transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-elevated)]"
                >
                  <div>
                    <div className="font-display text-base font-medium tracking-tight text-[var(--color-text-primary)]">
                      {p.title}
                    </div>
                    <div className="mt-1 text-xs text-[var(--color-text-muted)]">
                      {p.sub}
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="text-[var(--color-text-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
