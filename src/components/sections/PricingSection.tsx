"use client";

import { useState } from "react";
import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/constants";

const destinations = ["/product-tour/#tour-inventory", "/product-tour/#tour-reports", "/#evaluation"];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="content-section pricing-section" id="pricing">
      <div className="site-wrap">
        <div className="pricing-heading">
          <div className="section-intro"><p className="kicker">Pricing</p><h2>Compare PharmSync plans.</h2>
            <p>All prices are in Canadian dollars (CAD). Choose a plan for your catalogue, reporting needs and number of locations.</p>
            <a className="inline-action" href="#software-comparison">Compare with other software <ArrowRight size={15} /></a></div>
          <div className="billing-options" role="group" aria-label="Billing period">
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Annual</button>
          </div>
        </div>
        <div className="plan-grid">{PRICING_TIERS.map((tier, index) => (
          <article key={tier.name} className={tier.highlighted ? "plan plan-featured" : "plan"}>
            <h3>{tier.name}</h3><p>{tier.description}</p>
            <div className="price"><strong>${annual ? Math.round(tier.price * 0.8) : tier.price}</strong><span>{tier.priceNote}</span></div>
            <p className="billing-note">{tier.price === 0 ? "Free plan" : annual ? "Monthly equivalent, billed annually" : "Billed monthly"}</p>
            <ul>{tier.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
            <SiteLink className="inline-action" href={destinations[index]}>{tier.cta} <ArrowRight size={15} /></SiteLink>
          </article>
        ))}</div>
      </div>
    </section>
  );
}
