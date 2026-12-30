import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { DemandForecastSection, ForecastAlertsSection } from "@/components/sections/ForecastSections";
import { ProductTour } from "@/components/sections/ProductTour";
import { UseCasesSection } from "@/components/sections/UseCasesSection";
import { StockControlSection } from "@/components/sections/StockControlSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { BrandingSection } from "@/components/sections/BrandingSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { BuyerGuideSection } from "@/components/sections/BuyerGuideSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ScreenshotViewer } from "@/components/ui/ScreenshotViewer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <ScreenshotViewer>
      <Navbar />
      <main id="main">
        <HeroSection />
        <FeatureGrid />
        <DemandForecastSection />
        <ProductTour />
        <UseCasesSection />
        <StockControlSection />
        <ForecastAlertsSection />
        <ResourcesSection />
        <BrandingSection />
        <PricingSection />
        <ComparisonSection />
        <BuyerGuideSection />
        <FAQSection />
      </main>
      <Footer />
    </ScreenshotViewer>
  );
}
