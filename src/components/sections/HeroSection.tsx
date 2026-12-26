import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowDown, ArrowRight, Maximize2, Monitor } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import inventoryDetail from "@/assets/screens/inventory-detail.webp";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="site-wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Pharmacy inventory &amp; POS software</p>
          <h1>Know your stock.<br /><span>Plan your orders.</span></h1>
          <p className="hero-lead">Scan incoming deliveries, track what sells and see which lots expire next. PharmSync uses past sales to forecast demand and suggest what to order after counting stock on hand and deliveries already due.</p>
          <div className="hero-actions">
            <SiteLink className="action primary" href="/product-tour/">Take the product tour <ArrowRight size={17} /></SiteLink>
            <a className="action secondary" href="#pricing">Compare plans <ArrowDown size={15} /></a>
          </div>
        </div>
        <figure className="hero-product">
          <div className="product-bar">
            <span><Monitor size={15} /> Inventory workspace</span>
            <ScreenshotButton screen="inventory" aria-label="Open the full inventory screenshot"><Maximize2 size={16} /> Full size</ScreenshotButton>
          </div>
          <ScreenshotButton className="hero-capture" screen="inventory" aria-label="Inspect the full inventory screenshot">
            <Image src={inventoryDetail} alt="PharmSync inventory with barcodes, department, stock and expiry for sample products." priority sizes="(max-width: 820px) 92vw, 56vw" />
          </ScreenshotButton>
          <figcaption>Actual product screen <span aria-hidden="true">·</span> Sample inventory</figcaption>
        </figure>
      </div>
    </section>
  );
}
