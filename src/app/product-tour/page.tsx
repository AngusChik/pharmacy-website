import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ProductTour } from "@/components/sections/ProductTour";
import { ScreenshotViewer } from "@/components/ui/ScreenshotViewer";

const title = "Product Tour | PharmSync";
const description = "Walk through seven real PharmSync screens for inventory, receiving, sales, reordering, expiry, reports and shelf labels.";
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
        <section className="tour-example" aria-labelledby="lot-example">
          <div className="site-wrap example-grid">
            <div>
              <p className="kicker">Worked example</p>
              <h2 id="lot-example">One barcode, two expiry dates.</h2>
              <p>Suppose the shelf holds six packs that expire in June and ten that expire in September.
                A four-pack sale draws from the June lot first. The buyer sees twelve packs left, with both expiry dates still on record.</p>
              <a className="inline-action" href="#tour-receiving">Explore lot receiving <ArrowRight size={16} /></a>
            </div>
            <table className="example-stock">
              <caption>Stock before and after the example sale</caption>
              <thead><tr><th scope="col">Lot expiry</th><th scope="col">Before sale</th><th scope="col">After sale</th></tr></thead>
              <tbody>
                <tr><th scope="row">June</th><td>6 packs</td><td>2 packs</td></tr>
                <tr><th scope="row">September</th><td>10 packs</td><td>10 packs</td></tr>
              </tbody>
              <tfoot><tr><th scope="row">Total</th><td>16 packs</td><td>12 packs</td></tr></tfoot>
            </table>
          </div>
        </section>
      </main>
    </ScreenshotViewer>
  );
}
