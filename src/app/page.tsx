import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { InstitutionalStaking } from "@/components/sections/InstitutionalStaking";
import { AgenticInfra } from "@/components/sections/AgenticInfra";
import { InfraPlatform } from "@/components/sections/InfraPlatform";
import { BuiltFor } from "@/components/sections/BuiltFor";
import { Security } from "@/components/sections/Security";
import { Proof } from "@/components/sections/Proof";
import { FAQ, FAQJsonLd } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <InstitutionalStaking />
        <AgenticInfra />
        <InfraPlatform />
        <BuiltFor />
        <Security />
        <Proof />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyContact />
      <FAQJsonLd />
    </>
  );
}
