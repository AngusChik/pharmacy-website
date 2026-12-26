import type { Metadata } from "next";
import { ProductTour } from "@/components/sections/ProductTour";
import { ScreenshotViewer } from "@/components/ui/ScreenshotViewer";
import { LotExample } from "./LotExample";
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
        <div id="top"><ProductTour guided /></div>
        <LotExample />
        <noscript><style>{`.tour-studio .studio-tabs, .studio-chapter, .lot-control { display: none; }`}</style></noscript>
      </main>
    </ScreenshotViewer>
  );
}
