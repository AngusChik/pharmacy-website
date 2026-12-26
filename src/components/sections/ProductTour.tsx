"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, Boxes, CalendarClock, ChartColumn, Maximize2, PackageOpen, ReceiptText, ShoppingCart, Tags } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { productScreens } from "@/lib/product-screens";
import { GuidedChapter } from "./GuidedChapter";

const chapterIcons = { inventory: Boxes, receiving: PackageOpen, transactions: ReceiptText, reordering: ShoppingCart, expiry: CalendarClock, reports: ChartColumn, labels: Tags };

export function ProductTour({ guided = false }: { guided?: boolean }) {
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
    window.history.replaceState(window.history.state, "", "#tour-" + productScreens[index].id);
  }

  function stepTo(index: number) {
    select(index);
    const tab = tabs.current[index];
    tab?.focus({ preventScroll: true });
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const count = productScreens.length;
    const positions: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    stepTo(next);
  }

  return (
    <section className={guided ? "guided-tour tour-studio" : "content-section tour-section"} id="product-tour" aria-labelledby="tour-title">
      <div className={guided ? "studio-wrap" : "site-wrap"}>
        <header className="tour-heading">
          {guided ? <>
            <div>
              <p className="kicker">Interactive product tour</p>
              <h1 id="tour-title">A shift inside <span>PharmSync.</span></h1>
            </div>
            <div className="studio-intro">
              <p>From the first stock check to the final shelf label, follow seven workflows inside the software.</p>
              <SiteLink className="inline-action" href="/#software-comparison">Compare software <ArrowRight size={15} /></SiteLink>
            </div>
          </> : <>
            <div className="section-intro">
              <p className="kicker">Product tour</p>
              <h2 id="tour-title">Inside the pharmacy workspace.</h2>
              <p>Choose a task for a quick look, or take the guided tour to see what to check on each screen.</p>
            </div>
            <SiteLink className="action secondary" href="/product-tour/">Open the full product tour <ArrowRight size={16} /></SiteLink>
          </>}
        </header>
        <div className={guided ? "studio-tabs" : "tour-tabs"} role="tablist" aria-label="Pharmacy software screens">
          {productScreens.map((item, i) => {
            const Icon = chapterIcons[item.id];
            return <a key={item.id} ref={el => { tabs.current[i] = el; }} id={"tour-" + item.id} href={"#tour-" + item.id} role="tab"
              aria-selected={i === active} aria-controls="tour-panel" tabIndex={i === active ? 0 : -1}
              onClick={event => { event.preventDefault(); select(i); }} onKeyDown={event => navigate(event, i)}>
              {guided && <Icon size={17} aria-hidden="true" />}{item.label}
            </a>;
          })}
        </div>
        <div className={guided ? "studio-chapter" : "tour-panel"} role="tabpanel" tabIndex={0} id="tour-panel" aria-labelledby={"tour-" + screen.id}>
          {guided ? <GuidedChapter key={screen.id} screen={screen} index={active} onStep={stepTo} /> : <>
            <div className="tour-explanation">
              <h3>{screen.heading}</h3>
              <p>{screen.detail}</p>
              <ScreenshotButton className="inline-action" screen={screen.id}><Maximize2 size={16} /> Open full screenshot</ScreenshotButton>
            </div>
            <figure className="tour-figure">
              <ScreenshotButton className="tour-capture" screen={screen.id} aria-label={"Enlarge " + screen.label + " screenshot"}>
                <Image key={screen.id} src={screen.image} alt={screen.alt} loading="eager" sizes="(max-width: 820px) 92vw, 64vw" />
              </ScreenshotButton>
            </figure>
          </>}
        </div>
        <noscript><div className="no-script-screens">{productScreens.map(item => (
          <details key={item.id}><summary>{item.label} screenshot</summary>{guided && <p>{item.detail}</p>}<Image src={item.image} alt={item.alt} /></details>
        ))}</div></noscript>
      </div>
    </section>
  );
}
