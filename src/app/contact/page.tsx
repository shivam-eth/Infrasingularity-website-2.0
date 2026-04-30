import type { Metadata } from "next";
import { Clock, Mail, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the operations team behind validator clusters on 50+ mainnet networks. Partnerships, dedicated infrastructure, or agentic RPC early access.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Talk to InfraSingularity",
    description:
      "Talk to the operations team behind validator clusters on 50+ mainnet networks. Partnerships, dedicated infrastructure, or agentic RPC early access.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Talk to InfraSingularity",
    description:
      "Partnerships, dedicated infrastructure, or agentic RPC early access — talk to the team.",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Contact"
          title="Let's build something worth running."
          sub="Whether you're launching a network, scaling infrastructure, or shipping the first agent economy — we'd love to hear what you're working on."
        />
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            <aside className="space-y-8">
              {/* Response promise */}
              <div className="rounded-[var(--radius-card)] border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.04] p-5">
                <div className="flex items-center gap-2 text-[var(--color-accent)]">
                  <Clock className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Fast, human replies
                  </span>
                </div>
                <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                  A real engineer reads every message. We reply within{" "}
                  <span className="text-[var(--color-text-primary)]">one business day</span>
                  {" "}— usually sooner.
                </p>
              </div>

              {/* Direct email */}
              <div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                    Prefer email?
                  </div>
                </div>
                <a
                  href="mailto:product@infrasingularity.com"
                  className="mt-2 block font-display text-base text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                >
                  product@infrasingularity.com
                </a>
                <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                  Goes to the same team. Same reply time.
                </p>
              </div>

              {/* What to talk about */}
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  Great reasons to reach out
                </div>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--color-text-secondary)]">
                  <li className="flex gap-2">
                    <span className="text-[var(--color-accent)]">→</span>
                    You&apos;re launching a network and need genesis validators.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--color-accent)]">→</span>
                    You need RPC that doesn&apos;t flake under load.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--color-accent)]">→</span>
                    You&apos;re shipping an agent and want early access.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--color-accent)]">→</span>
                    You&apos;re exploring a protocol partnership.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--color-accent)]">→</span>
                    You&apos;re press, writing about infrastructure.
                  </li>
                </ul>
              </div>

              {/* Friendly note */}
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/40 p-5">
                <div className="flex items-center gap-2 text-[var(--color-accent-agentic)]">
                  <MessageCircle className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Just exploring?
                  </span>
                </div>
                <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                  No pitch, no sales funnel. Send us your weirdest infra question — we&apos;ll give you a straight answer.
                </p>
              </div>

              {/* Social */}
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  Also here
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <a
                      href="https://twitter.com"
                      className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      Twitter / X →
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com"
                      className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      LinkedIn →
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
