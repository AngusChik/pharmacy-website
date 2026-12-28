import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ScreenshotViewer } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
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
      <main id="main" className="tour-studio" aria-labelledby="tour-title">
        <div className="studio-wrap" id="product-tour">
          <header className="tour-heading" id="top">
            <div>
              <p className="kicker">Interactive product tour</p>
              <h1 id="tour-title">
                <span className="studio-title">A shift inside <span>PharmSync.</span></span>
                <span className="studio-title-short">Product tour</span>
              </h1>
            </div>
            <SiteLink className="inline-action" href="/#software-comparison">Compare software <ArrowRight size={15} /></SiteLink>
          </header>
          <TourContents />
        </div>
        <noscript><style>{`
          .studio-tools, .studio-open-image, .studio-pins, .tour-notes, .studio-related .screenshot-trigger, .lot-control { display: none; }
        `}</style></noscript>
      </main>
    </ScreenshotViewer>
  );
}
