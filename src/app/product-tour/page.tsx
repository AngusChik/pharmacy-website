import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { GuidedChapter } from "@/components/sections/GuidedChapter";
import { ScreenshotViewer } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import { productScreens } from "@/lib/product-screens";
import { LotExample } from "./LotExample";
import { TourContents } from "./TourContents";
import "./tour.css";

const title = "Product Tour | PharmSync";
const description = "Explore seven real PharmSync screens with guided close-ups, from inventory and receiving to forecast-based reordering and shelf labels. Try a sample lot sale.";
const url = "https://anguschik.github.io/pharmacy-website/product-tour/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "PharmSync", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function ProductTourPage() {
  return (
    <ScreenshotViewer>
      <main id="main">
        <div id="top">
          <section className="tour-studio" id="product-tour" aria-labelledby="tour-title">
            <div className="studio-wrap">
              <header className="tour-heading">
                <div>
                  <p className="kicker">Interactive product tour</p>
                  <h1 id="tour-title">A shift inside <span>PharmSync.</span></h1>
                </div>
                <div className="studio-intro">
                  <p>Scroll from the first stock check to the final shelf label, or jump to a workflow below.</p>
                  <SiteLink className="inline-action" href="/#software-comparison">Compare software <ArrowRight size={15} /></SiteLink>
                </div>
              </header>
              <TourContents />
              {productScreens.map((screen, index) => <GuidedChapter key={screen.id} screen={screen} first={index === 0} />)}
            </div>
          </section>
        </div>
        <LotExample />
        <noscript><style>{`.studio-tools, .studio-open-image, .studio-pins, .studio-caption, .tour-notes button, .studio-related .screenshot-trigger, .lot-control { display: none !important; }`}</style></noscript>
      </main>
    </ScreenshotViewer>
  );
}
