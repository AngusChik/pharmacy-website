"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Boxes, CalendarClock, ChartColumn, PackageOpen, ReceiptText, ShoppingCart, Tags } from "lucide-react";
import { GuidedChapter } from "@/components/sections/GuidedChapter";
import { productScreens } from "@/lib/product-screens";
import { LotExample } from "./LotExample";

const icons = { inventory: Boxes, receiving: PackageOpen, transactions: ReceiptText, reordering: ShoppingCart, expiry: CalendarClock, reports: ChartColumn, labels: Tags };

export function TourContents() {
  const [hash, setHash] = useState<string | null>(null);
  const tabs = useRef<(HTMLAnchorElement | null)[]>([]);
  const enhanced = hash !== null;
  const sampleSale = hash === "#lot-example";
  const current = sampleSale ? "#tour-receiving" : hash;
  const active = productScreens.find(screen => "#tour-" + screen.id === current) ?? productScreens[0];

  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function select(index: number) {
    const next = "#tour-" + productScreens[index].id;
    if (next !== window.location.hash) {
      window.history.pushState(window.history.state, "", next);
      setHash(next);
    }
    tabs.current[index]?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const count = productScreens.length;
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
      " ": index,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  }

  return <>
    <div className="studio-contents" role={enhanced ? "tablist" : "navigation"} aria-label="Pharmacy software screens">
      {productScreens.map((screen, index) => {
        const Icon = icons[screen.id];
        const selected = active.id === screen.id;
        const panel = "tour-" + screen.id;
        return <a key={screen.id} href={"#" + panel} id={"tab-" + screen.id} role={enhanced ? "tab" : undefined}
          ref={link => { tabs.current[index] = link; }} aria-selected={enhanced ? selected : undefined}
          aria-controls={selected && sampleSale ? "lot-example" : panel} tabIndex={enhanced && !selected ? -1 : 0}
          onClick={event => { event.preventDefault(); select(index); }}
          onKeyDown={event => navigate(event, index)}>
          <Icon size={17} aria-hidden="true" />{screen.label}
        </a>;
      })}
    </div>
    <div className="studio-stage" data-static={!enhanced || undefined}>
      {productScreens.map(screen => (
        <div className="studio-panel" id={"tour-" + screen.id} key={screen.id}
          role={enhanced ? "tabpanel" : "region"} aria-labelledby={"tab-" + screen.id} tabIndex={0}
          hidden={enhanced && (sampleSale || active.id !== screen.id)}>
          <GuidedChapter screen={screen} />
        </div>
      ))}
      <div className="studio-panel" id="lot-example" role={enhanced ? "tabpanel" : "region"} aria-labelledby="tab-receiving" tabIndex={0} hidden={enhanced && !sampleSale}>
        <LotExample />
      </div>
    </div>
  </>;
}
