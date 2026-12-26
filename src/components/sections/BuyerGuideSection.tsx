import { ArrowRight } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";

const checks = [
  { role: "For the owner", task: "Open a daily report. Which products moved, how much sold, and what gross profit did the day generate?", link: "reports", action: "See daily reporting" },
  { role: "For the inventory lead", task: "Pick a product you receive in more than one lot. Follow its quantity and expiry through receiving and a shelf check.", link: "receiving", action: "Inspect a delivery" },
  { role: "For the counter team", task: "Find a completed sale by date. Open the transaction to see the items and the original recorded amounts.", link: "transactions", action: "Look up a transaction" },
];

export function BuyerGuideSection() {
  return (
    <section className="content-section evaluation-section" id="evaluation">
      <div className="site-wrap">
        <div className="section-intro"><p className="kicker">Buyer’s checklist</p><h2>Evaluate it with your team.</h2>
          <p>Give each person a familiar task and use the product screens to compare it with today’s process.</p></div>
        <div className="role-grid">{checks.map(check => <article key={check.role}>
          <h3>{check.role}</h3><p>{check.task}</p><SiteLink className="inline-action" href={"/product-tour/#tour-" + check.link}>{check.action} <ArrowRight size={15} /></SiteLink>
        </article>)}</div>
      </div>
    </section>
  );
}
