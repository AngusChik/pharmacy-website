import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowRight } from "lucide-react";
import { PROFESSIONAL_MONTHLY_CAD } from "@/lib/constants";

const squarePricing = "https://squareup.com/ca/en/point-of-sale/retail/pricing";
const medakiPricing = "https://medaki.ca/pricing";
const medakiIntegrations = "https://medaki.ca/for-pharmacies/";
const squarePlusMonthly = 79;

export function ComparisonSection() {
  return (
    <section className="content-section comparison-section" id="software-comparison" aria-labelledby="comparison-title">
      <div className="site-wrap">
        <div className="section-intro">
          <p className="kicker">Software comparison</p>
          <h2 id="comparison-title">What does one store get for its monthly fee?</h2>
          <p>Compare PharmSync Professional with two simulated setups based on published Canadian plans.
            Figures are monthly software fees in CAD for one location. Hardware and payment processing are separate.</p>
        </div>
        <div className="comparison-grid">
          <article className="comparison-card comparison-own">
            <header><p>PharmSync Professional</p><h3>Pharmacy inventory &amp; POS</h3>
              <div className="comparison-price"><strong>${PROFESSIONAL_MONTHLY_CAD}</strong><span>/ month</span></div></header>
            <dl>
              <div><dt>At checkout</dt><dd>Record a counter sale against the earliest eligible lot for that barcode.</dd></div>
              <div><dt>In the stockroom</dt><dd>Receive lots with separate expiry dates, review supplier orders and prepare shelf labels in a shared queue.</dd></div>
              <div><dt>What the fee covers</dt><dd>Professional includes purchase order management, cost-of-goods reporting and sell-through reports.</dd></div>
            </dl>
            <SiteLink className="comparison-source" href="/product-tour/">See the PharmSync screens <ArrowRight size={14} /></SiteLink>
          </article>
          <article className="comparison-card">
            <header><p>Simulated setup · Square for Retail Free</p><h3>General retail register</h3>
              <div className="comparison-price"><strong>$0</strong><span>/ month on Free</span></div></header>
            <dl>
              <div><dt>At checkout</dt><dd>Take in-person payments and online orders. Transaction processing fees apply.</dd></div>
              <div><dt>In the stockroom</dt><dd>Free tracks item quantities. Purchase orders and barcode label printing require a paid retail plan.</dd></div>
              <div><dt>What changes the fee</dt><dd>Plus adds those tools and cost-of-goods reporting at ${squarePlusMonthly} per location per month.</dd></div>
            </dl>
            <a className="comparison-source" href={squarePricing}>Square Canada plan comparison <ArrowRight size={14} /></a>
          </article>
          <article className="comparison-card">
            <header><p>Simulated setup · MedaKi Essentials</p><h3>Online pharmacy storefront</h3>
              <div className="comparison-price"><strong>$50</strong><span>/ month after the offer</span></div></header>
            <dl>
              <div><dt>At checkout</dt><dd>Customers order online for pickup, local delivery or shipping. Staff manage those orders in a storefront dashboard.</dd></div>
              <div><dt>In the stockroom</dt><dd>The storefront can sync prices and inventory from an existing Positec or AutoStar register.</dd></div>
              <div><dt>What changes the fee</dt><dd>The first three months are $25 per month. Two team seats are included, with additional seats at $10 each per month.</dd></div>
            </dl>
            <div className="comparison-sources"><a className="comparison-source" href={medakiPricing}>MedaKi pricing</a>
              <a className="comparison-source" href={medakiIntegrations}>POS integrations <ArrowRight size={14} /></a></div>
          </article>
        </div>
        <div className="comparison-note">
          <p><strong>Need purchase orders and cost-of-goods reports?</strong> PharmSync Professional includes both for ${PROFESSIONAL_MONTHLY_CAD} per location. Square for Retail Plus includes them for ${squarePlusMonthly}, a monthly difference of ${Math.abs(squarePlusMonthly - PROFESSIONAL_MONTHLY_CAD)} in software fees.</p>
          <small>Prices checked <time dateTime="2026-12-26">December 26, 2026</time>.</small>
        </div>
      </div>
    </section>
  );
}
