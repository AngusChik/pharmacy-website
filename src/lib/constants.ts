import type { NavLink, PricingTier, FAQ, FooterColumn } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Product tour", href: "/product-tour/" },
  { label: "AI forecasting", href: "/#powered-by-ai" },
  { label: "Workflows", href: "/#workflows" },
  { label: "Branding", href: "/#custom-branding" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export const PROFESSIONAL_MONTHLY_CAD = 49;

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: 0,
    priceNote: "/mo",
    description: "For single pharmacies getting started",
    features: [
      "Up to 250 SKUs",
      "Basic POS system",
      "Barcode scanning",
      "Daily stock alerts",
      "Email support",
    ],
    cta: "Explore inventory",
    highlighted: false,
  },
  {
    name: "Professional",
    price: PROFESSIONAL_MONTHLY_CAD,
    priceNote: "/mo per location",
    description: "For growing pharmacies needing more power",
    features: [
      "Unlimited SKUs",
      "Advanced reporting (COGS, sell-through)",
      "Purchase order management",
      "CSV import/export",
      "Multi-device sync",
      "Priority email support",
    ],
    cta: "Explore reporting",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: 149,
    priceNote: "/mo per location",
    description: "For multi-location pharmacy groups",
    features: [
      "Everything in Professional",
      "Multi-location management",
      "Stock transfers between locations",
      "Vendor management",
      "Advanced analytics dashboard",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Review team requirements",
    highlighted: false,
  },
];

export const FAQS: FAQ[] = [
  { question: "What does PharmSync manage?", answer: "PharmSync covers front-store inventory and point of sale. Staff can receive stock by lot, record sales, track expiry dates, prepare reorders, print labels and review reports." },
  { question: "Can one barcode have more than one expiry date?", answer: "Yes. Deliveries can have separate lots under the same product. Each lot carries its own quantity and expiry, and checkout draws from the earliest eligible stock." },
  { question: "Who decides how much to reorder?", answer: "PharmSync suggests a quantity using forecast demand, a safety buffer, usable stock and incoming deliveries. The buyer reviews the figures and can adjust the quantity before sending a supplier order." },
  { question: "How does the forecast handle a slow seller or a stockout?", answer: "PharmSync can use a model for occasional sales and take recorded unfilled requests into account when that setting is enabled. When the sales history is thin, the buyer gets a review date and a prompt to check demand." },
  { question: "Can our team work from phones and other counters?", answer: "The main pharmacy computer hosts the workspace. Other workstations connect across the shop network. Staff can use Connect Phone to join from a phone on the pharmacy Wi-Fi." },
  { question: "Can we follow up on expired stock and corrections?", answer: "Staff can collect and review expiring lots, record removals and generate business loss reports. Transaction details keep the recorded sale, and authorized staff can preview corrections before submitting them." },
  { question: "What should we bring to a software evaluation?", answer: "Choose a typical delivery, one product with two expiry dates and a report you review regularly. Walk through receiving, stock lookup and reporting with the people who do those jobs." },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { heading: "Software", links: [
    { label: "Product tour", href: "/product-tour/" }, { label: "Receiving & checkout", href: "/#workflows" },
    { label: "Stock control", href: "/#stock-control" }, { label: "Software comparison", href: "/#software-comparison" },
    { label: "Demand forecasting", href: "/#powered-by-ai" }, { label: "Forecasting alerts", href: "/#forecast-alerts" },
  ] },
  { heading: "Plan your rollout", links: [{ label: "Workstations & mobile", href: "/#setup" }, { label: "Custom branding", href: "/#custom-branding" }, { label: "Compare plans", href: "/#pricing" }, { label: "Buyer’s checklist", href: "/#evaluation" }, { label: "Common questions", href: "/#faq" }] },
];
