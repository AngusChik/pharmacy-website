import {
  ArrowRight, CalendarDays, CheckCircle2, Clock3, Maximize2, Package, TriangleAlert, Truck, X,
} from "lucide-react";
import { useRef, type KeyboardEvent, type RefObject } from "react";
import type { ScreenshotId } from "@/lib/product-screens";
import styles from "./OrderRecommendation.module.css";

const views = [
  { id: "forecast-review", label: "Recommendation" },
  { id: "forecast-breakdown", label: "Breakdown" },
  { id: "forecast-history", label: "Demand history" },
] as const satisfies { id: ScreenshotId; label: string }[];
export type ForecastView = (typeof views)[number]["id"];

// These are the inputs from the training catalogue used for the three app screenshots.
const demand = 31;
const safety = 3;
const onHand = 7;
const incoming = 4;
const target = demand + safety;
const order = target - onHand - incoming;
const stock = [
  { label: "On hand", count: onHand },
  { label: "Confirmed for Dec 29", count: incoming },
  { label: "Still needed", count: order },
];
const calculation = [
  ["30-day demand, rounded up", demand],
  ["Safety stock", `+ ${safety}`],
  ["Target stock", target],
  ["Usable stock", `− ${onHand}`],
  ["Confirmed in time", `− ${incoming}`],
  ["Recommended order", `${order} packs`],
];
const events = [
  { icon: Truck, label: "Dec 29, 2026 · Incoming stock", note: `${incoming} packs confirmed` },
  { icon: CalendarDays, label: "Dec 29, 2026 · Order by this date", note: "Allow 7 days for delivery" },
  { icon: TriangleAlert, label: "Jan 5, 2027 · Projected stock gap", note: "About 8 open days of stock left" },
];

function Summary() {
  return <>
    <div className={styles.notice}>
      <Clock3 size={20} />
      <div><strong>About 8 open days of stock left</strong>
        Stock may run out on Jan 5, 2027 unless more arrives in time.</div>
    </div>
    <div className={styles.target}>
      <h3>30-day stock target <span>{target} packs</span></h3>
      <p>{demand} packs of expected demand plus {safety} packs of safety stock</p>
      <div className={styles.bar} aria-hidden="true">
        {stock.map(({ label, count }) => <span key={label} style={{ flexGrow: count }} />)}
      </div>
      <dl className={styles.legend}>
        {stock.map(({ label, count }) => <div key={label}><dt>{label}</dt><dd>{count} packs</dd></div>)}
      </dl>
    </div>
  </>;
}

function Breakdown() {
  return <div className={styles.breakdown}>
    <div>
      <h3>How we got to {order}</h3>
      <dl className={styles.ledger}>
        {calculation.map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>)}
      </dl>
    </div>
    <div>
      <h3>Delivery timeline</h3>
      <ol className={styles.timeline}>
        {events.map(({ icon: Icon, label, note }) => <li key={label}>
          <span><Icon size={19} /></span>
          <div><strong>{label}</strong>{note}</div>
        </li>)}
      </ol>
    </div>
  </div>;
}

function History() {
  return <div className={styles.history}>
    <h3>Demand history</h3>
    <p>All three periods point to about {demand} packs a month. The 30-day forecast is 30.63 packs, rounded up to {demand} for ordering.</p>
    <dl>{["Last 90 days", "Last 180 days", "Last year"].map(period =>
      <div key={period}><dt>{period}</dt><dd>About {demand} packs per month</dd></div>)}</dl>
  </div>;
}

type Props = {
  view: ForecastView;
  onView: (view: ForecastView) => void;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onScreenshot: () => void;
};

export function OrderRecommendation({ view, onView, closeRef, onClose, onScreenshot }: Props) {
  const tabs = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const summary = view === "forecast-review";

  function select(next: ForecastView) {
    onView(next);
    body.current?.scrollTo(0, 0);
    tabs.current?.querySelector<HTMLButtonElement>(`#tab-${next}`)?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = views.length;
    const keys: Record<string, number> = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0, End: count - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    select(views[keys[event.key]].id);
  }

  return <div className={styles.preview}>
    <div className={styles.heading}>
      <span className={styles.package}><Package size={28} /></span>
      <div>
        <h2 id="screenshot-title">Fabric bandages</h2>
        <p>Sample catalogue</p>
      </div>
      <span className={styles.status}><Clock3 size={16} />Order soon</span>
      <button type="button" ref={closeRef} aria-label="Close order recommendation" onClick={onClose}><X size={21} /></button>
    </div>
    <div className={styles.tabs} role="tablist" ref={tabs} aria-label="Sample order details">
      {views.map(({ id, label }, index) =>
        <button key={id} type="button" role="tab" aria-selected={view === id} tabIndex={view === id ? 0 : -1}
          id={`tab-${id}`} aria-controls={`panel-${id}`} aria-label={label}
          onClick={() => select(id)} onKeyDown={event => navigate(event, index)}>
          {id === "forecast-history" ? <><span>Demand </span>history</> : label}
        </button>)}
    </div>
    <div className={styles.body} ref={body}>
      {views.map(({ id }) => <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={view !== id} tabIndex={0}>
        {view === id && (view === "forecast-history" ? <History /> : <>
          <div className={styles.lead}>
            <div>Recommended order<strong><b>{order}</b> packs</strong></div>
            <div>Estimated order date<strong>By Dec 29, 2026</strong><span>Allow 7 days for delivery</span></div>
            <button type="button" onClick={() => select(summary ? "forecast-breakdown" : "forecast-review")}>
              {summary ? "Review calculation" : "Recommendation"}<ArrowRight size={18} />
            </button>
          </div>
          {summary ? <Summary /> : <Breakdown />}
          <p className={styles.clear}><CheckCircle2 size={19} />This alert clears when usable stock and timely deliveries cover demand and safety stock.</p>
        </>)}
      </div>)}
    </div>
    <div className={styles.footer}>
      <span>Sample data · Dec 26, 2026</span>
      <button type="button" onClick={onScreenshot}><Maximize2 size={15} />View app screenshot</button>
    </div>
  </div>;
}
