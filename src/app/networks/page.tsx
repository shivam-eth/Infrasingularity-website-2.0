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
};

// Group networks by category (extend as data grows)
const categorized = [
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

export default function NetworksPage() {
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
          <div className="mt-8 space-y-14">
            {categorized.map((group) => (
              <div key={group.category}>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {group.category}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {group.items.map((name) => (
                    <div
                      key={name}
                      className="group flex items-center gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/60 px-4 py-4 transition-colors hover:border-[var(--color-accent)]/40"
                    >
                      <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]/70 group-hover:bg-[var(--color-accent)]" />
                      <span className="font-display text-sm tracking-tight">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-sm text-[var(--color-text-muted)]">
            Plus {supportedNetworks.length}+ more. Full list available on request.
          </div>
        </Container>

        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
