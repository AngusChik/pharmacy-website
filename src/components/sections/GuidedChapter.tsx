"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowRight, Crosshair, Maximize2, Monitor, MousePointer2, RotateCcw } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import type { productScreens } from "@/lib/product-screens";

type Screen = (typeof productScreens)[number];

// Center the selected point where possible, keeping the screenshot against all four frame edges.
function cameraOrigin(point: { x: number; y: number }, zoom: number) {
  const origin = (percent: number) => Math.min(100, Math.max(0, (percent * zoom - 50) / (zoom - 1)));
  return origin(point.x) + "% " + origin(point.y) + "%";
}

export function GuidedChapter({ screen, first }: { screen: Screen; first: boolean }) {
  const [focus, setFocus] = useState<number | null>(null);
  const frame = useRef<HTMLElement>(null);
  const point = focus === null ? null : screen.inspect[focus];
  const id = "tour-" + screen.id;
  const noteId = id + "-note";
  const wideZoom = 2.1;
  const narrowZoom = point && "frameWidth" in point ? 100 / point.frameWidth : 3.9;
  const camera = point ? {
    "--wide-zoom": wideZoom, "--wide-origin": cameraOrigin(point, wideZoom),
    "--narrow-zoom": narrowZoom, "--narrow-origin": cameraOrigin(point, narrowZoom),
  } as CSSProperties : undefined;

  function inspect(i: number, fromPointerInGuide = false) {
    const opening = focus !== i;
    setFocus(opening ? i : null);
    if (opening && fromPointerInGuide && window.matchMedia("(max-width: 820px)").matches) {
      const viewer = frame.current;
      const menu = document.getElementById("tour-contents");
      if (viewer && menu && viewer.getBoundingClientRect().top < menu.getBoundingClientRect().bottom) {
        viewer.scrollIntoView({ block: "start" });
      }
    }
  }

  function resetView() {
    frame.current?.querySelector<HTMLButtonElement>('.studio-pin[aria-pressed="true"]')?.focus({ preventScroll: true });
    setFocus(null);
  }

  return <section className="studio-chapter" id={id} aria-labelledby={id + "-title"} tabIndex={-1}>
    <header className="studio-chapter-intro">
      <h2 id={id + "-title"}><span className="studio-chapter-label">{screen.label}</span>{screen.chapterTitle}</h2>
      <p className="studio-chapter-detail">{screen.detail}</p>
    </header>
    <figure className="studio-window" ref={frame}>
      <div className="studio-toolbar">
        <span className="studio-window-title"><Monitor size={17} aria-hidden="true" />{screen.label}</span>
        <span className="studio-sample">Sample data</span>
        <div className="studio-tools">
          {point && <button type="button" onClick={resetView} aria-label="Reset to the whole screen"><RotateCcw size={15} />Reset</button>}
          <ScreenshotButton screen={screen.id} aria-label={"Open full " + screen.label + " screenshot"}><Maximize2 size={15} />Expand</ScreenshotButton>
        </div>
      </div>
      <div className="studio-shot" style={{ aspectRatio: screen.image.width + " / " + screen.image.height, ...camera }} data-focused={point !== null}>
        <Image className="studio-image" src={screen.image} alt={screen.alt} loading={first ? "eager" : "lazy"} sizes="(max-width: 820px) 95vw, 67vw" />
        <ScreenshotButton className="studio-open-image" screen={screen.id}><span className="sr-only">Enlarge {screen.label} screenshot</span></ScreenshotButton>
        <div className="studio-pins">
          {screen.inspect.map((item, i) => (
            <button key={item.label} className="studio-pin" type="button" hidden={focus !== null && focus !== i}
              aria-label={"Inspect " + item.label} aria-pressed={focus === i} aria-controls={noteId}
              style={{ left: item.x + "%", top: item.y + "%" }} onClick={() => inspect(i)}>
              <span>{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <figcaption className="studio-caption" id={noteId} aria-live="polite" aria-atomic="true">
        {point ? <Crosshair size={16} aria-hidden="true" /> : <MousePointer2 size={16} aria-hidden="true" />}
        <span>{point ? point.text : "Select a numbered marker to take a closer look."}</span>
      </figcaption>
    </figure>
    <div className="studio-guide">
      <div className="tour-notes">
        <h3>Inspect this screen</h3>
        <ol>{screen.inspect.map((item, i) => (
          <li key={item.label}>
            <button type="button" aria-pressed={focus === i} aria-controls={noteId}
              onClick={event => inspect(i, event.detail > 0)}>
              <span className="studio-point-number" aria-hidden="true">{i + 1}</span>{item.label}<Crosshair size={15} aria-hidden="true" />
            </button>
            <noscript><p><strong>{item.label}.</strong> {item.text}</p></noscript>
          </li>
        ))}</ol>
      </div>
      {screen.id === "receiving" && <div className="studio-related">
        <a className="inline-action" href="#lot-example">Try the two-lot sale <ArrowDown size={14} /></a>
      </div>}
      {screen.id === "reordering" && <div className="studio-related">
        <ScreenshotButton screen="forecast-review" className="inline-action"><Maximize2 size={14} />Inspect a sample forecast</ScreenshotButton>
        <SiteLink className="inline-action" href="/#forecast-alerts">How forecasting alerts work <ArrowRight size={14} /></SiteLink>
      </div>}
      {screen.id === "labels" && <div className="studio-related">
        <SiteLink className="inline-action" href="/#pricing">Compare plans <ArrowRight size={15} /></SiteLink>
      </div>}
    </div>
  </section>;
}
