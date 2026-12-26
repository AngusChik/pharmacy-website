import Image from "next/image";
import { ArrowDown, ArrowRight, Maximize2 } from "lucide-react";
import demandHistory from "@/assets/screens/forecast-history.webp";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";

const alertGroups = [
  { label: "Order now", text: "Usable stock may run out before the next delivery. Check the suggested quantity and confirm when the supplier can deliver." },
  { label: "Order soon", text: "Stock is approaching its reorder point. The buyer gets an estimated order-by date that accounts for supplier lead time." },
  { label: "Wait for now", text: "Stock on hand and confirmed deliveries cover expected sales. The team can revisit the item on its next review date." },
  { label: "Needs attention", text: "A short-dated lot, a stock discrepancy or limited sales history needs a second look. The alert explains what to check." },
];

export function DemandForecastSection() {
  return (
    <section className="content-section forecast-section" id="powered-by-ai" aria-labelledby="forecast-title">
      <div className="site-wrap">
        <div className="forecast-overview">
          <div className="forecast-intro">
            <p className="kicker">Powered by AI</p>
            <h2 id="forecast-title">How much stock should you order?</h2>
            <p>PharmSync uses completed transactions to forecast demand on the days your pharmacy is open.
              It accounts for sales corrections and, with enough history, tests which statistical forecast best fits each product’s sales.</p>
            <p>Expected sales plus a safety buffer set the stock target. PharmSync checks which lots can sell before expiry
              and when confirmed deliveries are due, then recommends how much to order and when.</p>
            <a className="inline-action" href="#forecast-alerts">See forecasting alerts <ArrowDown size={15} /></a>
          </div>
          <figure className="forecast-screen">
            <ScreenshotButton screen="forecast-history" aria-label="Enlarge the sample demand history">
              <Image src={demandHistory} sizes="(max-width: 820px) 92vw, 48vw"
                alt="PharmSync compares the last 90 days, 180 days and year of sample bandage sales. All three point to about 31 packs a month." />
            </ScreenshotButton>
            <figcaption>
              <span>Demand history · Sample transactions</span>
              <ScreenshotButton screen="forecast-history" aria-label="Open the demand history screenshot at full size">Full size <Maximize2 size={14} /></ScreenshotButton>
            </figcaption>
          </figure>
        </div>
        <article className="forecast-example" aria-labelledby="forecast-example-title">
          <header>
            <div>
              <h3 id="forecast-example-title">A 30-day forecast for fabric bandages</h3>
              <p>In this sample, PharmSync expects about 31 packs to sell and adds three packs of safety stock.</p>
            </div>
            <ScreenshotButton className="inline-action" screen="forecast-review"><Maximize2 size={15} /> See the order recommendation</ScreenshotButton>
          </header>
          <dl className="forecast-quantities">
            <div><dt>Target stock</dt><dd><strong>34</strong> packs</dd></div>
            <div><dt>Usable on the shelf</dt><dd><strong>7</strong> packs</dd></div>
            <div><dt>Confirmed incoming</dt><dd><strong>4</strong> packs</dd></div>
            <div><dt>Suggested order</dt><dd><strong>23</strong> packs</dd></div>
          </dl>
        </article>
      </div>
    </section>
  );
}

export function ForecastAlertsSection() {
  return (
    <section className="content-section forecast-alerts" id="forecast-alerts" aria-labelledby="alerts-title">
      <div className="site-wrap">
        <header className="forecast-alerts-header">
          <div className="section-intro">
            <p className="kicker">Forecasting alerts</p>
            <h2 id="alerts-title">See which products need a decision today.</h2>
            <p>In-app alerts group products into four priorities in Review Suggestions. Each product has a reason and a dated next step.
              The buyer reviews the quantity before sending a supplier order.</p>
          </div>
          <ScreenshotButton className="action secondary" screen="forecast-priorities"><Maximize2 size={16} /> View the alert board</ScreenshotButton>
        </header>
        <dl className="forecast-priorities">
          {alertGroups.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.text}</dd></div>)}
        </dl>
        <SiteLink className="inline-action" href="/product-tour/#tour-reordering">Explore the reordering workflow <ArrowRight size={15} /></SiteLink>
      </div>
    </section>
  );
}
