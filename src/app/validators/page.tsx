import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { InstitutionalStaking } from "@/components/sections/InstitutionalStaking";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Validator Operations",
  description:
    "Validator clusters for L1s, L2s, and AVSs across 50+ mainnet networks. Signer isolation, genesis-set eligibility, zero slashing incidents across every network we've run.",
  alternates: { canonical: "/validators" },
};

export default function ValidatorsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Primary Product"
          title="Run your validators like a production system."
          sub="Validator clusters for L1s, L2s, and AVSs — signer isolation, multi-region failover, and governance alignment, operated by the team you'd hire if you could."
        />
        <TrustStrip />
        <InstitutionalStaking />
        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
