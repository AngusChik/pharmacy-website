import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { ScreenshotButton, ScreenshotViewer } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import inventory from "@/assets/screens/inventory.webp";
import mobileInventory from "@/assets/screens/mobile-inventory.webp";
import { TourContents } from "./TourContents";
import "./tour.css";

const title = "Product Tour | PharmSync";
const description = "Follow a pharmacy shift from the first scan to the last shelf label. Explore seven real PharmSync screens, try a sale and see how a forecast becomes an order.";
const url = "https://anguschik.github.io/pharmacy-website/product-tour/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "PharmSync", type: "website" },
  twitter: { card: "summary", title, description },
};

function Opening() {
  return <header className="tour-opening" id="product-tour">
    <div className="opening-scene">
      <div className="opening-copy">
        <div className="opening-title">
          <p>Interactive product tour</p>
          <h1 id="tour-title">PharmSync</h1>
          <p>From the stockroom to the counter.</p>
        </div>
        <div className="opening-reveal">
          <h2>One inventory.<br />Two ways to see it.</h2>
          <p>Look up a product at the counter or check the same stock from the aisle.</p>
        </div>
      </div>
      <div className="opening-devices">
        <div className="opening-laptop">
          <div className="device-display">
            <Image src={inventory} alt="PharmSync inventory on a laptop" loading="eager" fetchPriority="high" />
            <ScreenshotButton screen="inventory"><span className="sr-only">Enlarge the desktop inventory view</span></ScreenshotButton>
          </div>
        </div>
        <div className="opening-phone">
          <div className="device-display">
            <Image src={mobileInventory} alt="The same inventory on a phone" loading="eager" />
            <ScreenshotButton screen="mobile-inventory"><span className="sr-only">Enlarge the phone inventory view</span></ScreenshotButton>
          </div>
        </div>
      </div>
      <a className="opening-start" href="#tour-inventory">Scroll to explore <ArrowDown size={17} /></a>
    </div>
  </header>;
}

function Closing() {
  return <section className="tour-ending" aria-labelledby="tour-end-title">
    <h2 id="tour-end-title">Your turn at<br />the counter.</h2>
    <div>
      <SiteLink className="action primary" href="/#pricing">Compare plans <ArrowRight size={17} /></SiteLink>
      <SiteLink className="inline-action" href="/#software-comparison">Compare software <ArrowRight size={16} /></SiteLink>
    </div>
    <a href="#top" className="inline-action">Replay the tour <ArrowUp size={16} /></a>
  </section>;
}

export default function ProductTourPage() {
  return (
    <ScreenshotViewer>
      <main id="main" className="tour-studio" aria-labelledby="tour-title">
        <div id="top" />
        <Opening />
        <TourContents />
        <Closing />
        <noscript><style>{`
          .studio-tools, .studio-open-image, .studio-pins, .tour-notes, .forecast-break .screenshot-trigger, .lot-control, .opening-reveal { display: none; }
          .tour-studio .tour-opening::after, .tour-studio .studio-chapter .chapter-track::after { content: none; }
          .opening-devices button { display: none; }
          .studio-contents .tour-count { visibility: hidden; }
        `}</style></noscript>
      </main>
    </ScreenshotViewer>
  );
}
