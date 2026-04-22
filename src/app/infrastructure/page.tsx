import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { PageHeader } from "@/components/layout/PageHeader";
import { InfraPlatform } from "@/components/sections/InfraPlatform";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Validator clusters, managed nodes, low-latency RPC, and dedicated environments — each run by the same on-call engineers and the same SLAs.",
  alternates: { canonical: "/infrastructure" },
};

export default function InfrastructurePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Infrastructure Platform"
          title="Four products. One operations team."
          sub="Validator clusters, managed nodes, low-latency RPC, and dedicated environments — each running on the same on-call engineers and the same SLAs."
        />
        <TrustStrip />
        <InfraPlatform />
        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
