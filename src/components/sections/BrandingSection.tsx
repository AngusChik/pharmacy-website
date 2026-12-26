import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import dashboardHeader from "@/assets/screens/branding-header.webp";

export function BrandingSection() {
  return (
    <section className="content-section branding-section" id="custom-branding" aria-labelledby="branding-title">
      <div className="site-wrap branding-grid">
        <div>
          <p className="kicker">Custom branding</p>
          <h2 id="branding-title">Your pharmacy’s name on the dashboard.</h2>
          <p className="section-lead">
            Custom branding is available during setup. We can use your logo and colours in the dashboard
            header, with your store’s address and phone number close at hand for the counter team.
          </p>
        </div>
        <figure className="branding-example">
          <ScreenshotButton screen="branding" aria-label="Enlarge the sample branded dashboard">
            <Image
              src={dashboardHeader}
              alt="Sample Pharmacy’s teal logo, name and contact details above its inventory totals."
              sizes="(max-width: 420px) 90vw, 380px"
            />
          </ScreenshotButton>
          <figcaption>
            <span>Example dashboard branding</span>
            <ScreenshotButton screen="branding" aria-label="Open the sample branded dashboard header at full size">
              Full size <Maximize2 size={14} aria-hidden="true" />
            </ScreenshotButton>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
