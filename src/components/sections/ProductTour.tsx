"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { productScreens } from "@/lib/product-screens";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";

export function ProductTour({ guided = false }: { guided?: boolean }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLAnchorElement | null)[]>([]);
  const screen = productScreens[active];
  const last = productScreens.length - 1;
  const Title = guided ? "h1" : "h2";
  const ScreenHeading = guided ? "h2" : "h3";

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
    window.history.replaceState(window.history.state, "", "#tour-" + productScreens[index].id);
  }

  function stepTo(index: number) {
    select(index);
    const tab = tabs.current[index];
    tab?.focus({ preventScroll: true });
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % productScreens.length,
      ArrowLeft: (index + last) % productScreens.length,
      Home: 0,
      End: last,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={guided ? "guided-tour" : "content-section tour-section"} id="product-tour" aria-labelledby="tour-title">
      <div className="site-wrap">
        <header className="tour-heading">
          <div className="section-intro">
            <p className="kicker">Product tour</p>
            <Title id="tour-title">{guided ? "A shift inside PharmSync." : "Inside the pharmacy workspace."}</Title>
            <p>{guided
              ? "Follow seven tasks from the counter to the stockroom. Each screen comes from the working software with sample inventory. Select a task or move through the tour in order."
              : "Choose a task for a quick look, or take the guided tour to see what to check on each screen."}</p>
          </div>
          {guided
            ? <SiteLink className="inline-action" href="/#software-comparison">Compare software <ArrowRight size={16} /></SiteLink>
            : <SiteLink className="action secondary" href="/product-tour/">Open the full product tour <ArrowRight size={16} /></SiteLink>}
        </header>
        <div className="tour-tabs" role="tablist" aria-label="Pharmacy software screens">
          {productScreens.map((item, i) => (
            <a key={item.id} ref={el => { tabs.current[i] = el; }} id={"tour-" + item.id} href={"#tour-" + item.id} role="tab"
              aria-selected={i === active} aria-controls="tour-panel" tabIndex={i === active ? 0 : -1}
              onClick={event => { event.preventDefault(); select(i); }} onKeyDown={event => navigate(event, i)}>{item.label}</a>
          ))}
        </div>
        <div className="tour-panel" role="tabpanel" tabIndex={0} id="tour-panel" aria-labelledby={"tour-" + screen.id}>
          <div className="tour-explanation">
            {guided && <p className="tour-progress" aria-live="polite">{screen.label} · Screen {active + 1} of {productScreens.length}</p>}
            <ScreenHeading>{screen.heading}</ScreenHeading>
            <p>{screen.detail}</p>
            {guided
              ? <div className="tour-notes"><h3>What to look for</h3><ul>{screen.inspect.map(note => <li key={note}>{note}</li>)}</ul></div>
              : <ScreenshotButton className="inline-action" screen={screen.id}><Maximize2 size={16} /> Open full screenshot</ScreenshotButton>}
            {guided && screen.id === "reordering" && <div className="tour-forecast-links">
              <ScreenshotButton className="inline-action" screen="forecast-review"><Maximize2 size={15} /> Inspect a sample forecast</ScreenshotButton>
              <SiteLink className="inline-action" href="/#forecast-alerts">How forecasting alerts work <ArrowRight size={15} /></SiteLink>
            </div>}
          </div>
          <figure className="tour-figure">
            <ScreenshotButton className="tour-capture" screen={screen.id} aria-label={"Enlarge " + screen.label + " screenshot"}>
              <Image key={screen.id} src={screen.image} alt={screen.alt} loading="eager" sizes="(max-width: 820px) 92vw, 64vw" />
            </ScreenshotButton>
            {guided && <figcaption>
              <span>{screen.label} · Sample data</span>
              <ScreenshotButton className="inline-action" screen={screen.id}><Maximize2 size={15} /> Open full screenshot</ScreenshotButton>
            </figcaption>}
          </figure>
        </div>
        {guided && <nav className="tour-paging" aria-label="Guided tour steps">
          <button type="button" disabled={active === 0} onClick={() => stepTo(active - 1)}><ArrowLeft size={16} /> Previous</button>
          {active < last
            ? <button className="action primary" type="button" onClick={() => stepTo(active + 1)}>Next · {productScreens[active + 1].label} <ArrowRight size={16} /></button>
            : <SiteLink className="action primary" href="/#pricing">Compare plans <ArrowRight size={16} /></SiteLink>}
        </nav>}
        <noscript><div className="no-script-screens">{productScreens.map(item => (
          <details key={item.id}><summary>{item.label} screenshot</summary><Image src={item.image} alt={item.alt} /></details>
        ))}</div></noscript>
      </div>
    </section>
  );
}
