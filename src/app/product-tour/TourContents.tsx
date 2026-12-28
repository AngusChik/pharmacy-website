"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, Maximize2 } from "lucide-react";
import { GuidedChapter } from "@/components/sections/GuidedChapter";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import { productScreens } from "@/lib/product-screens";
import { LotExample } from "./LotExample";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

// Smooth the beginning and end of a move without changing the page's scroll speed.
function ease(from: number, to: number, value: number) {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

function useTourProgress() {
  const rail = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ chapter: -1, step: 0 });

  useEffect(() => {
    const nav = rail.current!;
    const root = nav.closest("main")!;
    const opening = root.querySelector<HTMLElement>(".tour-opening")!;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>(".studio-chapter"));
    const breaks = Array.from(root.querySelectorAll<HTMLElement>(".tour-break, .tour-ending"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const phone = window.matchMedia("(max-width: 680px)");
    let frame = 0;
    let lastChapter = -1;
    let lastStep = -1;

    function paint() {
      frame = 0;
      const height = window.innerHeight;
      const bar = nav.offsetHeight;
      const intro = opening.getBoundingClientRect();
      const lead = opening.firstElementChild!.clientHeight;
      const bounds = chapters.map(chapter => ({
        rect: chapter.getBoundingClientRect(),
        sceneHeight: chapter.firstElementChild!.clientHeight,
      }));
      const pauses = breaks.map(section => section.getBoundingClientRect());
      const start = bounds[0].rect.top;
      const end = bounds[bounds.length - 1].rect.bottom;
      const readingLine = bar + (height - bar) * .4;
      let current = 0;
      let step = 0;

      if (intro.bottom >= -height) {
        const travel = intro.height - lead;
        const unfold = travel > 1 ? ease(0, .93, -intro.top / travel) : 0;
        opening.style.setProperty("--unfold", unfold.toFixed(4));
      }

      for (const [index, { rect, sceneHeight }] of bounds.entries()) {
        if (rect.top <= readingLine) current = index;
        if (rect.bottom < 0 || rect.top > height) continue;
        const node = chapters[index];
        const travel = rect.height - sceneHeight;
        const progress = travel > 1 ? clamp((bar - rect.top) / travel) : 0;
        const arriving = motion.matches ? ease(.04, .85, (rect.top - bar) / (height - bar)) : 0;
        const leaving = motion.matches ? ease(.05, .95, (height - rect.bottom) / (height - bar)) : 0;

        // Wider screens can pan directly. Pull back between the tighter phone
        // crops so the selected point stays inside the frame during the move.
        const overlap = phone.matches ? .02 : .11;
        const first = ease(.035, .26, progress) - ease(.39, .52 + overlap, progress);
        const second = ease(.52 - overlap, .65, progress) - ease(.82, 1, progress);
        node.style.setProperty("--arrival", arriving.toFixed(4));
        node.style.setProperty("--departure", leaving.toFixed(4));
        node.style.setProperty("--first", first.toFixed(4));
        node.style.setProperty("--second", second.toFixed(4));
        if (index === current && progress > .09 && progress < .95) step = progress < .52 ? 1 : 2;
      }

      for (const [i, rect] of pauses.entries()) {
        if (rect.bottom < 0 || rect.top > height) continue;
        const reveal = motion.matches ? ease(.05, .65, (height - rect.top) / height) : 1;
        breaks[i].style.setProperty("--reveal", reveal.toFixed(4));
      }

      const progress = clamp((bar - start) / Math.max(1, end - start - (height - bar)));
      nav.style.setProperty("--read", progress.toFixed(4));
      if (current !== lastChapter || step !== lastStep) {
        lastChapter = current;
        lastStep = step;
        setPosition({ chapter: current, step });
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    // Let larger text and short landscape screens flow normally if a scene can't fit.
    function measure() {
      const bar = nav.offsetHeight;
      const available = window.innerHeight - bar;
      const natural = chapters.map(chapter => chapter.firstElementChild!.clientHeight > available + 1);
      if (chapters.some((chapter, i) => chapter.hasAttribute("data-natural") !== natural[i])) {
        // A fragment can land before hydration. Preserve that alignment if a
        // preceding scene just lost its pinned scroll distance.
        const target = document.getElementById(window.location.hash.slice(1));
        const aligned = target && Math.abs(target.getBoundingClientRect().top - bar) < 2;
        chapters.forEach((chapter, i) => chapter.toggleAttribute("data-natural", natural[i]));
        if (aligned) target.scrollIntoView({ block: "start", behavior: "instant" });
      }
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    chapters.forEach(chapter => observer.observe(chapter.firstElementChild!));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return { rail, ...position };
}

function ForecastExample() {
  return <section id="order-example" className="tour-break forecast-break" aria-labelledby="forecast-example-title">
    <div className="forecast-story">
      <p className="scene-label">AI demand forecasting</p>
      <h2 id="forecast-example-title">Why order 23 packs?</h2>
      <p>Sales history points to 31 packs of fabric bandages over the next 30 days. A three-pack buffer brings the target to 34.</p>
      <dl aria-label="Sample order calculation">
        {[
          ["34", "Target stock"], ["−7", "On the shelf"], ["−4", "On the way"], ["23", "Packs to order"],
        ].map(([amount, label]) => <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>)}
      </dl>
      <div className="forecast-actions">
        <ScreenshotButton screen="forecast-review" className="inline-action" aria-label="Inspect a sample forecast"><Maximize2 size={16} />Sample forecast</ScreenshotButton>
        <SiteLink className="inline-action" href="/#forecast-alerts">Forecasting alerts <ArrowRight size={16} /></SiteLink>
      </div>
    </div>
  </section>;
}

export function TourContents() {
  const { rail, chapter, step } = useTourProgress();

  return <>
    <nav className="studio-contents" ref={rail} aria-label="Product tour chapters">
      <div>
        <a className="tour-home" href="#top" aria-label="Back to the start of the tour">Pharm<span>Sync</span><ArrowUp size={15} /></a>
        <div className="chapter-links">
          {productScreens.map((screen, i) => (
            <a key={screen.id} href={"#tour-" + screen.id} aria-current={i === chapter ? "location" : undefined}>
              {screen.label}
            </a>
          ))}
        </div>
        <span className="tour-count" aria-hidden="true">0{Math.max(0, chapter) + 1} <span>/</span> 0{productScreens.length}</span>
      </div>
    </nav>
    {productScreens.map((screen, i) => <Fragment key={screen.id}>
      <GuidedChapter screen={screen} number={i + 1} step={i === chapter ? step : 0} />
      {screen.id === "receiving" && <LotExample />}
      {screen.id === "reordering" && <ForecastExample />}
    </Fragment>)}
  </>;
}
