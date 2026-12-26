import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { UseCasesSection } from "@/components/sections/UseCasesSection";
import { StockControlSection } from "@/components/sections/StockControlSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { BuyerGuideSection } from "@/components/sections/BuyerGuideSection";
import { FAQSection } from "@/components/sections/FAQSection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <FeatureGrid />
        <EcosystemSection />
        <UseCasesSection />
        <StockControlSection />
        <ResourcesSection />
        <PricingSection />
        <BuyerGuideSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
