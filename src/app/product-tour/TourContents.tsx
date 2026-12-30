"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2, RotateCcw } from "lucide-react";
import { NavMenu, TourHome } from "@/components/layout/Navbar";
import { GuidedChapter } from "@/components/sections/GuidedChapter";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import { productScreens } from "@/lib/product-screens";
import { LotExample } from "./LotExample";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
// Scroll distance shared by two consecutive screens, measured in scene heights.
const handoffLength = .58;

// The two interactive examples are stops within their respective chapters.
const stops = [
  { id: "top", label: "Tour start" },
  ...productScreens.flatMap(screen => {
    const chapter = { id: "tour-" + screen.id, label: screen.label };
    if (screen.id === "receiving") return [chapter, { id: "lot-example", label: "Sample sale" }];
    if (screen.id === "reordering") return [chapter, { id: "order-example", label: "Order example" }];
    return [chapter];
  }),
  { id: "tour-end", label: "End of tour" },
];

// Smooth the beginning and end of a move without changing the page's scroll speed.
function ease(from: number, to: number, value: number) {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

function useTourProgress() {
  const rail = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ chapter: 0, step: 0, stop: 1 });

  useEffect(() => {
    const nav = rail.current!;
    const root = nav.closest("main")!;
    const opening = root.querySelector<HTMLElement>(".tour-opening")!;
    const openingScene = opening.querySelector<HTMLElement>(".opening-scene")!;
    const masthead = root.querySelector<HTMLElement>(".masthead")!;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>(".studio-chapter"));
    const scenes = chapters.map(node => node.querySelector<HTMLElement>(".chapter-scene")!);
    const breaks = Array.from(root.querySelectorAll<HTMLElement>(".tour-break, .tour-ending"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const phone = window.matchMedia("(max-width: 680px)");
    root.style.setProperty("--handoff", String(handoffLength));
    let frame = 0;
    let lastChapter = -1;
    let lastStep = -1;
    let lastStop = -1;
    let cameraY = window.scrollY;
    let lastTime = 0;
    let snap = true;
    let latestLink = 0;
    let activeScene: HTMLElement | undefined;

    function paint(time: number) {
      frame = 0;
      const height = window.innerHeight;
      const bar = nav.offsetHeight;
      const intro = opening.getBoundingClientRect();
      const lead = openingScene.clientHeight;
      const bounds = chapters.map((chapter, i) => ({
        rect: chapter.getBoundingClientRect(),
        sceneHeight: scenes[i].clientHeight,
        joinsNext: chapter.hasAttribute("data-join"),
      }));
      const pauses = breaks.map(section => section.getBoundingClientRect());
      const start = bounds[0].rect.top;
      const end = bounds[bounds.length - 1].rect.bottom;
      let current = 0;
      let step = 0;

      // Only ease the artwork. The document, anchors and progress bar always
      // follow native scrolling, including on touchscreens and trackpads.
      const distance = window.scrollY - cameraY;
      const jump = snap || !motion.matches || Math.abs(distance) > height * .72;
      const dt = Math.min(34, time - lastTime);
      lastTime = time;
      cameraY += jump ? distance : distance * (1 - Math.exp(-dt / 74));
      if (Math.abs(window.scrollY - cameraY) < .3) cameraY = window.scrollY;
      const lag = window.scrollY - cameraY;
      root.toggleAttribute("data-cut", jump);
      snap = false;

      const travel = intro.height - lead;
      const unfold = travel > 1 ? ease(0, .94, (masthead.offsetHeight - intro.top - lag) / travel) : 0;
      opening.style.setProperty("--unfold", unfold.toFixed(4));
      opening.toggleAttribute("data-revealed", unfold >= .46);

      for (const [index, { rect, sceneHeight, joinsNext }] of bounds.entries()) {
        const node = chapters[index];
        const joinsPrevious = bounds[index - 1]?.joinsNext;
        const overlapHeight = sceneHeight * handoffLength;
        const waiting = joinsPrevious && rect.top - bar > overlapHeight / 2;
        const past = joinsNext && rect.bottom - bar <= overlapHeight / 2;

        // Keep one interactive screen at a time while two sticky tracks overlap.
        if (waiting || past) {
          const side = waiting ? "next" : "past";
          if (node.dataset.side !== side) node.dataset.side = side;
        } else {
          node.removeAttribute("data-side");
        }
        if (joinsPrevious ? !waiting : rect.top <= bar + (height - bar) * .4) current = index;
        if (rect.bottom < 0 || rect.top > height) continue;

        const runway = rect.height - (joinsNext ? overlapHeight : sceneHeight);
        const progress = runway > 1 ? clamp((bar - rect.top - lag) / runway) : 0;
        const incoming = (rect.top - bar + lag) / sceneHeight;
        const outgoing = (bar + sceneHeight - rect.bottom - lag) / sceneHeight;
        const arrival = motion.matches && !joinsPrevious ? ease(.04, .9, incoming) : 0;
        const departure = motion.matches && !joinsNext ? ease(.05, .95, outgoing) : 0;
        const handoff = clamp(Math.max(joinsPrevious ? incoming / handoffLength : 0,
          joinsNext ? 1 - (rect.bottom - bar + lag) / overlapHeight : 0));
        const depth = Math.sin(handoff * Math.PI);

        // Pull back between tighter phone crops to keep the focus point in frame.
        const overlap = phone.matches ? .02 : .11;
        const first = ease(.025, .28, progress) - ease(.39, .52 + overlap, progress);
        const second = ease(.52 - overlap, .65, progress) - ease(.81, 1, progress);
        node.style.setProperty("--arrival", arrival.toFixed(4));
        node.style.setProperty("--departure", departure.toFixed(4));
        node.style.setProperty("--depth", depth.toFixed(4));
        node.style.setProperty("--first", first.toFixed(4));
        node.style.setProperty("--second", second.toFixed(4));
        if (index === current) step = progress <= .09 || progress >= .95 ? 0 : progress < .52 ? 1 : 2;
      }

      for (const [i, rect] of pauses.entries()) {
        if (rect.bottom < 0 || rect.top > height) continue;
        const reveal = motion.matches ? ease(0, .6, (height - rect.top - lag) / height) : 1;
        breaks[i].style.setProperty("--reveal", reveal.toFixed(4));
      }

      const progress = clamp((bar - start) / Math.max(1, end - start - (height - bar)));
      nav.style.setProperty("--read", progress.toFixed(4));
      const readingLine = bar + (height - bar) * .4;
      const pause = pauses.findIndex(rect => rect.top <= readingLine && rect.bottom > readingLine);
      // Snapshot only the visible scene. The sticky navigation stays clickable during a fade.
      const scene = intro.bottom > readingLine ? openingScene : pause >= 0 ? breaks[pause] : scenes[current];
      if (scene !== activeScene) {
        activeScene?.removeAttribute("data-current-scene");
        scene.setAttribute("data-current-scene", "");
        activeScene = scene;
      }
      const id = pause >= 0 ? breaks[pause].id : chapters[current].id;
      const stop = stops.findIndex(item => item.id === id);
      if (current !== lastChapter || step !== lastStep || stop !== lastStop) {
        lastChapter = current;
        lastStep = step;
        lastStop = stop;
        setPosition({ chapter: current, step, stop });
      }
      if (lag || (jump && motion.matches)) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    // Two adjacent screens can share a stage when both fit. The extra sticky
    // distance is offset by negative margins, keeping every fragment stable.
    function measure() {
      const bar = nav.offsetHeight;
      const available = window.innerHeight - bar;
      const natural = scenes.map(scene => scene.clientHeight > available + 1);
      const target = document.getElementById(window.location.hash.slice(1));
      const aligned = target && Math.abs(target.getBoundingClientRect().top - bar) < 2;
      const animated = motion.matches && window.matchMedia("(min-height: 560px)").matches;
      chapters.forEach((chapter, i) => {
        chapter.toggleAttribute("data-natural", natural[i]);
        chapter.toggleAttribute("data-join", animated && !natural[i] && !natural[i + 1]
          && chapter.nextElementSibling === chapters[i + 1]);
      });
      if (aligned) target.scrollIntoView({ block: "start", behavior: "instant" });
      snap = true;
      schedule();
    }

    function onJump() {
      snap = true;
      schedule();
    }

    // Fade directly to a selected chapter instead of playing every zoom between
    // two distant links. Preserve native fragment history and modified clicks.
    function onLink(event: MouseEvent) {
      if (!motion.matches || !document.startViewTransition || event.defaultPrevented ||
          event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.hash;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      const selection = ++latestLink;
      const transition = document.startViewTransition(() => {
        if (selection !== latestLink) return;
        if (window.location.hash === hash) target.scrollIntoView();
        else window.location.hash = hash;
        if (frame) cancelAnimationFrame(frame);
        snap = true;
        flushSync(() => paint(performance.now()));
      });
      // A second click can cancel the first snapshot before it has painted.
      transition.ready.catch(error => {
        if (error.name !== "AbortError") throw error;
      });
    }

    function onFocus(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
      const hidden = target.closest<HTMLElement>(".studio-chapter[data-side]");
      if (hidden) {
        hidden.scrollIntoView({ block: "start", behavior: "instant" });
        onJump();
      }
    }

    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    scenes.forEach(scene => observer.observe(scene));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", onJump);
    root.addEventListener("click", onLink);
    root.addEventListener("focusin", onFocus);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      activeScene?.removeAttribute("data-current-scene");
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", onJump);
      root.removeEventListener("click", onLink);
      root.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", measure);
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
        <ScreenshotButton screen="forecast-review" className="inline-action"><Maximize2 size={16} />Order recommendation</ScreenshotButton>
        <SiteLink className="inline-action" href="/#forecast-alerts">Forecasting alerts <ArrowRight size={16} /></SiteLink>
      </div>
    </div>
  </section>;
}

export function TourContents() {
  const { rail, chapter, step, stop } = useTourProgress();
  const previous = stops[stop - 1];
  const next = stops[stop + 1];
  const links = productScreens.map((screen, i) => (
    <a key={screen.id} href={"#tour-" + screen.id} aria-current={i === chapter ? "location" : undefined}>
      {screen.label}
    </a>
  ));

  return <>
    <nav className="studio-contents" ref={rail} aria-label="Product tour chapters">
      <div>
        <TourHome />
        <div className="chapter-links">{links}</div>
        <NavMenu className="chapter-picker" label={`Choose chapter, ${productScreens[chapter].label}`}
          summary={<><span>0{chapter + 1}</span>{productScreens[chapter].label}<ChevronDown size={16} /></>}>
          <a href="#top">Tour start</a>
          {links}
        </NavMenu>
        <div className="tour-controls">
          <a href={"#" + previous.id} title={"Previous · " + previous.label} aria-label={"Previous, " + previous.label}>
            <ChevronLeft size={19} />
          </a>
          <span className="tour-count" aria-hidden="true">0{chapter + 1} <span>/</span> 0{productScreens.length}</span>
          {next ? <a href={"#" + next.id} title={"Next · " + next.label} aria-label={"Next, " + next.label}>
            <ChevronRight size={19} />
          </a> : <a href="#top" title="Replay tour" aria-label="Replay tour"><RotateCcw size={17} /></a>}
        </div>
      </div>
    </nav>
    {productScreens.map((screen, i) => <Fragment key={screen.id}>
      <GuidedChapter screen={screen} number={i + 1} step={i === chapter ? step : 0} />
      {screen.id === "receiving" && <LotExample />}
      {screen.id === "reordering" && <ForecastExample />}
    </Fragment>)}
  </>;
}
