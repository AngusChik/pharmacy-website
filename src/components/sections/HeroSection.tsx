import Image from "next/image";
import { ArrowDown, ArrowRight, Maximize2, Monitor } from "lucide-react";
import inventoryDetail from "@/assets/screens/inventory-detail.webp";
import inventory from "@/assets/screens/inventory.webp";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="site-wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Pharmacy inventory &amp; POS software</p>
          <h1>Know your stock.<br /><span>Plan your orders.</span></h1>
          <p className="hero-lead">Scan incoming deliveries, track what sells and see which lots expire next. With PharmSync, your buyer can check suggested orders against what’s already on the shelf.</p>
          <div className="hero-actions">
            <a className="action primary" href="#product-tour">Take the product tour <ArrowRight size={17} /></a>
            <a className="action secondary" href="#pricing">Compare plans <ArrowDown size={15} /></a>
          </div>
        </div>
        <figure className="hero-product">
          <div className="product-bar">
            <span><Monitor size={15} /> Inventory workspace</span>
            <a href={inventory.src} target="_blank" rel="noopener noreferrer" aria-label="Open the full inventory screenshot in a new tab"><Maximize2 size={16} /> Full size</a>
          </div>
          <a className="hero-capture" href={inventory.src} target="_blank" rel="noopener noreferrer" aria-label="Inspect the full inventory screenshot">
            <Image src={inventoryDetail} alt="PharmSync inventory with barcodes, department, stock and expiry for sample products." priority sizes="(max-width: 820px) 92vw, 56vw" />
          </a>
          <figcaption>Actual product screen <span aria-hidden="true">·</span> Sample inventory</figcaption>
        </figure>
      </div>
    </section>
  );
}
