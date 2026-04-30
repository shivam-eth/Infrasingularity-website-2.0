import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { AgenticInfra } from "@/components/sections/AgenticInfra";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Agentic Infrastructure",
  description:
    "Programmatic endpoints, metered payments, and agent-to-agent settlement — the Web3 infrastructure layer autonomous agents will transact through.",
  alternates: { canonical: "/agentic" },
  openGraph: {
    title: "Agentic Infrastructure — InfraSingularity",
    description:
      "One endpoint that accepts intent, resolves pricing, signs under scoped authority, and settles on-chain in a single round trip. Built for autonomous agents.",
    url: "/agentic",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Infrastructure — InfraSingularity",
    description:
      "One endpoint that accepts intent, resolves pricing, signs under scoped authority, and settles on-chain in a single round trip.",
  },
};

export default function AgenticPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Agentic Infrastructure · Private beta"
          title="The Web3 layer autonomous agents will transact on."
          sub="Agents don't hold private keys. They don't watch dashboards. They need one endpoint that accepts intent, prices it, signs it under scoped authority, and settles it on-chain — in a single round trip."
          tone="agentic"
        />
        <AgenticInfra />
        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
