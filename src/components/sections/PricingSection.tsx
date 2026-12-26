"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/constants";

const destinations = ["#tour-inventory", "#tour-reports", "#evaluation"];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="content-section pricing-section" id="pricing">
      <div className="site-wrap">
        <div className="pricing-heading">
          <div className="section-intro"><p className="kicker">Pricing</p><h2>Compare PharmSync plans.</h2>
            <p>Start with the size of your catalogue, the reports you need and the number of locations you operate.</p></div>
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
            <a className="inline-action" href={destinations[index]}>{tier.cta} <ArrowRight size={15} /></a>
          </article>
        ))}</div>
      </div>
    </section>
  );
}
