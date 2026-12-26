import Image from "next/image";
import { Maximize2, Monitor, ScanBarcode, Smartphone } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import phoneInventory from "@/assets/screens/mobile-inventory.webp";

export function ResourcesSection() {
  return (
    <section className="setup-section" id="setup">
      <div className="site-wrap setup-grid">
        <div>
          <p className="kicker">Workstations &amp; mobile</p>
          <h2>Take inventory to the shelf.</h2>
          <p className="section-lead">Run the pharmacy workspace on the main Windows computer. Counter staff use browsers on the shop network, and a phone can join over pharmacy Wi-Fi for a shelf check.</p>
          <dl className="setup-list">
            <div><dt><Monitor size={20} /> At the counter</dt><dd>Look up stock, record a sale and open its transaction details from a staff workstation.</dd></div>
            <div><dt><Smartphone size={20} /> On the floor</dt><dd>Use Connect Phone on the dashboard, sign in, then check quantities and expiry dates beside the shelf.</dd></div>
            <div><dt><ScanBarcode size={20} /> At the label printer</dt><dd>Collect labels in the shared queue, review the sheet and print the generated PDF.</dd></div>
          </dl>
        </div>
        <figure className="phone-figure">
          <ScreenshotButton screen="mobile-inventory" aria-label="Open the full mobile inventory screenshot"><Image src={phoneInventory} sizes="235px" alt="Actual mobile inventory screen with product search, stock totals, a product list and bottom navigation." /></ScreenshotButton>
          <figcaption><ScreenshotButton screen="mobile-inventory">Mobile inventory <Maximize2 size={14} /></ScreenshotButton></figcaption>
        </figure>
      </div>
    </section>
  );
}
