import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Operators and engineers wanted — validator operations, protocol engineering, and the infrastructure agents will transact on.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers — InfraSingularity",
    description:
      "A small, focused team building infrastructure for the most demanding Web3 protocols. Operators and engineers welcome.",
    url: "/careers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers — InfraSingularity",
    description:
      "Operators and engineers wanted for validator operations, protocol engineering, and agentic infrastructure.",
  },
};

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Careers"
          title="Build infrastructure that matters."
          sub="We're a small, focused team. When we hire, we look for operators and engineers who care deeply about reliability, correctness, and the protocols they support."
        />
        <Container>
          <div className="mx-auto max-w-2xl py-4 pb-24">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/[0.04] p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Current openings
              </div>
              <h2 className="mt-4 font-display text-2xl tracking-tight">
                No open roles right now.
              </h2>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                We hire slowly and deliberately. If you think you&apos;d be a strong fit — infrastructure engineering, protocol operations, or distributed systems — reach out directly. We read every message.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="primary">
                  Introduce yourself
                </Button>
              </div>
            </div>

            <div className="mt-10 space-y-6 text-sm text-[var(--color-text-secondary)]">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  What we value
                </div>
                <ul className="mt-4 space-y-3">
                  <li className="flex gap-3">
                    <span className="text-[var(--color-accent)]">→</span>
                    Operator mentality. You're not satisfied until it's running perfectly.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[var(--color-accent)]">→</span>
                    Protocol fluency. You understand the mechanism you're securing — not only the systems that run it.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[var(--color-accent)]">→</span>
                    Bias toward transparency. We run infra other people depend on.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
