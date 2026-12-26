import { Plus } from "lucide-react";
import { FAQS } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="content-section faq-section" id="faq">
      <div className="site-wrap faq-grid">
        <div className="section-intro"><p className="kicker">FAQ</p><h2>Questions before you choose.</h2></div>
        <div className="faq-list">{FAQS.map(faq => <details key={faq.question}>
          <summary>{faq.question}<Plus size={18} aria-hidden="true" /></summary><p>{faq.answer}</p>
        </details>)}</div>
      </div>
    </section>
  );
}
