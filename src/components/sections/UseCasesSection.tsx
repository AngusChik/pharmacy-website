import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import receiving from "@/assets/screens/receiving.webp";

const stages = [
  { title: "Receive each lot", text: "Scan the product, select an existing lot or create one with the new expiry, then record how many packs arrived.", link: "receiving" },
  { title: "Sell from eligible stock", text: "Checkout reduces the available quantity from the eligible lot that expires first. Each movement stays associated with the sale.", link: "transactions" },
  { title: "Review what’s left", text: "Before the next order, look up remaining quantities and upcoming expiries for that same product.", link: "inventory" },
];

export function UseCasesSection() {
  return (
    <section className="content-section workflow-section" id="workflows">
      <div className="site-wrap workflow-grid">
        <div>
          <p className="kicker">Receiving to checkout</p>
          <h2>One barcode.<br />Two deliveries.</h2>
          <p className="section-lead">A second case arrives with a different expiry date. Here’s how the stockroom, the counter and the buyer work from the same product record.</p>
          <ol className="steps">{stages.map(stage => (
            <li key={stage.title}><div><h3><SiteLink href={"/product-tour/#tour-" + stage.link}>{stage.title} <ArrowRight size={15} /></SiteLink></h3><p>{stage.text}</p></div></li>
          ))}</ol>
        </div>
        <figure className="workflow-figure">
          <ScreenshotButton screen="receiving" aria-label="Open the full check-in screen">
            <Image src={receiving} alt="A sample delivery in Check-in with a selected product, recorded lot, incoming quantity and stock movement history." sizes="(max-width: 820px) 92vw, 52vw" />
          </ScreenshotButton>
          <figcaption><strong>Check-in</strong> · Scanned product, lot assignment and movement history</figcaption>
        </figure>
      </div>
    </section>
  );
}
