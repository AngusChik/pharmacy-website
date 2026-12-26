"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { productScreens } from "@/lib/product-screens";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";

export function EcosystemSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLAnchorElement | null)[]>([]);
  const screen = productScreens[active];

  useEffect(() => {
    function syncHash() {
      const index = productScreens.findIndex(item => window.location.hash === "#tour-" + item.id);
      if (index >= 0) setActive(index);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function select(index: number) {
    setActive(index);
    window.history.replaceState(null, "", "#tour-" + productScreens[index].id);
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const last = productScreens.length - 1;
    const positions: Record<string, number> = { ArrowRight: (index + 1) % (last + 1), ArrowLeft: (index + last) % (last + 1), Home: 0, End: last };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="content-section tour-section" id="product-tour">
      <div className="site-wrap">
        <div className="section-intro">
          <p className="kicker">Product tour</p>
          <h2>Inside the pharmacy workspace.</h2>
          <p>Choose a task to see the screen your team would use. Each view opens at full size.</p>
        </div>
        <div className="tour-tabs" role="tablist" aria-label="Pharmacy software screens">
          {productScreens.map((item, i) => (
            <a key={item.id} ref={el => { tabs.current[i] = el; }} id={"tour-" + item.id} href={"#tour-" + item.id} role="tab"
              aria-selected={i === active} aria-controls="tour-panel" tabIndex={i === active ? 0 : -1}
              onClick={event => { event.preventDefault(); select(i); }} onKeyDown={event => navigate(event, i)}>{item.label}</a>
          ))}
        </div>
        <div className="tour-panel" role="tabpanel" tabIndex={0} id="tour-panel" aria-labelledby={"tour-" + screen.id}>
          <div className="tour-explanation">
            <h3>{screen.heading}</h3>
            <p>{screen.detail}</p>
            <ScreenshotButton className="inline-action" screen={screen.id}><Maximize2 size={16} /> Open full screenshot</ScreenshotButton>
          </div>
          <ScreenshotButton className="tour-capture" screen={screen.id} aria-label={"Enlarge " + screen.label + " screenshot"}>
            <Image src={screen.image} alt={screen.alt} sizes="(max-width: 820px) 92vw, 60vw" />
          </ScreenshotButton>
        </div>
        <noscript><div className="no-script-screens">{productScreens.map(item => (
          <details key={item.id}><summary>{item.label} screenshot</summary><Image src={item.image} alt={item.alt} /></details>
        ))}</div></noscript>
      </div>
    </section>
  );
}
