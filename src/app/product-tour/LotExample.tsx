"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

const lots = [{ expiry: "June", packs: 6 }, { expiry: "September", packs: 10 }] as const;
const total = lots[0].packs + lots[1].packs;
const packs = (count: number) => count + (count === 1 ? " pack" : " packs");

export function LotExample() {
  const [sold, setSold] = useState(4);
  const remaining = [Math.max(0, lots[0].packs - sold), lots[1].packs - Math.max(0, sold - lots[0].packs)];

  return <section className="lot-example" id="lot-example" aria-labelledby="lot-example-title">
    <div className="studio-wrap lot-layout">
      <div className="lot-story">
        <p className="kicker">Try a sample sale</p>
        <h2 id="lot-example-title">One barcode, two expiry dates.</h2>
        <p>Six packs expire in June and ten in September. Change the quantity sold to see checkout draw from the earlier lot first.</p>
        <a className="inline-action" href="#tour-receiving">Explore lot receiving <ArrowRight size={16} /></a>
      </div>
      <div className="lot-counter">
        <div className="lot-control">
          <div className="lot-control-label"><label htmlFor="packs-sold">Sale quantity</label><output htmlFor="packs-sold">{packs(sold)}</output></div>
          <input id="packs-sold" type="range" min="0" max={total} step="1" value={sold}
            aria-valuetext={packs(sold) + " sold"} aria-controls="lot-balance" onChange={event => setSold(event.target.valueAsNumber)}
            style={{ "--sold-percent": (sold / total) * 100 + "%" } as CSSProperties} />
        </div>
        <noscript><p className="lot-static">Sample sale of four packs</p></noscript>
        <table className="lot-balance" id="lot-balance">
          <caption className="sr-only">Stock before and after the sample sale</caption>
          <thead><tr><th scope="col">Lot expiry</th><th scope="col">Before sale</th><th scope="col">After sale</th></tr></thead>
          <tbody>{lots.map((lot, i) => <tr key={lot.expiry}>
            <th scope="row">{lot.expiry}</th><td>{packs(lot.packs)}</td>
            <td><strong>{packs(remaining[i])}</strong><span className="lot-packs" aria-hidden="true">
              {Array.from({ length: lot.packs }, (_, n) => <i key={n} data-on-shelf={n < remaining[i]} />)}
            </span></td>
          </tr>)}</tbody>
          <tfoot><tr><th scope="row">Total</th><td>{packs(total)}</td><td>{packs(total - sold)}</td></tr></tfoot>
        </table>
      </div>
    </div>
  </section>;
}
