import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowRight } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import expiry from "@/assets/screens/expiry.webp";
import reordering from "@/assets/screens/reordering.webp";

export function StockControlSection() {
  return (
    <section className="content-section" id="stock-control">
      <div className="site-wrap">
        <div className="section-intro"><p className="kicker">For pharmacy owners and buyers</p><h2>See where stock needs a decision.</h2></div>
        <div className="control-grid">
          <article className="control-card">
            <div><h3>Pull expiring stock with a record of the loss.</h3>
              <p>Build a collection from the affected lots, review the quantities, then record what came off the shelf. Use the Expired Log and saved business loss reports when you need the figures later.</p>
              <SiteLink className="inline-action" href="/product-tour/#tour-expiry">Explore expiry collections <ArrowRight size={16} /></SiteLink></div>
            <ScreenshotButton className="control-capture" screen="expiry" aria-label="Inspect the full stock expiry screen"><Image src={expiry} alt="Expiry collection draft and affected lot in the Stock Expiry workspace." sizes="(max-width: 700px) 92vw, 45vw" /></ScreenshotButton>
          </article>
          <article className="control-card">
            <div><h3>Review replenishment before committing to it.</h3>
              <p>Compare recently purchased items with quantities on hand. Adjust suggested order quantities, check the supplier preview and follow the purchase order as stock arrives.</p>
              <SiteLink className="inline-action" href="/product-tour/#tour-reordering">Explore reorder planning <ArrowRight size={16} /></SiteLink></div>
            <ScreenshotButton className="control-capture" screen="reordering" aria-label="Inspect the full reorder screen"><Image src={reordering} alt="Recently Purchased table with editable order quantities and available units." sizes="(max-width: 700px) 92vw, 45vw" /></ScreenshotButton>
          </article>
        </div>
      </div>
    </section>
  );
}
