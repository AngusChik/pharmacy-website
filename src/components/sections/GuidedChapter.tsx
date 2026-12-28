"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Crosshair, Maximize2, Monitor, RotateCcw } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import type { productScreens } from "@/lib/product-screens";

type Screen = (typeof productScreens)[number];

// Center the selected point where possible, keeping the screenshot against all four frame edges.
function cameraOrigin(point: { x: number; y: number }, zoom: number) {
  const origin = (percent: number) => Math.min(100, Math.max(0, (percent * zoom - 50) / (zoom - 1)));
  return origin(point.x) + "% " + origin(point.y) + "%";
}

export function GuidedChapter({ screen }: { screen: Screen }) {
  const [focus, setFocus] = useState<number | null>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const point = focus === null ? null : screen.inspect[focus];
  const noteId = "tour-" + screen.id + "-note";
  const wideZoom = 2.1;
  const narrowZoom = point && "frameWidth" in point ? 100 / point.frameWidth : 3.9;
  const camera = point ? {
    "--wide-zoom": wideZoom, "--wide-origin": cameraOrigin(point, wideZoom),
    "--narrow-zoom": narrowZoom, "--narrow-origin": cameraOrigin(point, narrowZoom),
  } as CSSProperties : undefined;

  function inspect(i: number) {
    setFocus(focus === i ? null : i);
  }

  function resetView() {
    if (focus !== null) pins.current[focus]?.focus({ preventScroll: true });
    setFocus(null);
  }

  return <div className="studio-chapter">
    <div className="studio-frame">
      <figure className="studio-window">
        <figcaption className="studio-toolbar">
          <span className="studio-window-title"><Monitor size={17} aria-hidden="true" />{screen.label}</span>
          <span className="studio-sample">Sample data</span>
          <div className="studio-tools">
            {point && <button type="button" onClick={resetView} aria-label="Reset to the whole screen"><RotateCcw size={15} /><span>Reset</span></button>}
            <ScreenshotButton screen={screen.id} aria-label={"Open full " + screen.label + " screenshot"}><Maximize2 size={15} /><span>Expand</span></ScreenshotButton>
          </div>
        </figcaption>
        <div className="studio-shot" style={{ aspectRatio: screen.image.width + " / " + screen.image.height, ...camera }}>
          <Image className="studio-image" src={screen.image} alt={screen.alt} loading={screen.id === "inventory" ? "eager" : "lazy"} sizes="(max-width: 820px) 95vw, 67vw" />
          <ScreenshotButton className="studio-open-image" screen={screen.id}><span className="sr-only">Enlarge {screen.label} screenshot</span></ScreenshotButton>
          <div className="studio-pins">
            {screen.inspect.map((item, i) => (
              <button key={item.label} className="studio-pin" type="button" hidden={focus !== null && focus !== i}
                ref={pin => { pins.current[i] = pin; }}
                aria-label={"Inspect " + item.label} aria-pressed={focus === i} aria-controls={noteId}
                style={{ left: item.x + "%", top: item.y + "%" }} onClick={() => inspect(i)}>
                <span>{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </figure>
    </div>
    <div className="studio-guide">
      <div className="studio-chapter-intro">
        <h2>{screen.chapterTitle}</h2>
        <p className="studio-chapter-detail" id={noteId} aria-live="polite" aria-atomic="true">{point?.text ?? screen.tourSummary}</p>
      </div>
      <div className="tour-notes">
        <h3>Inspect this screen</h3>
        <ol>{screen.inspect.map((item, i) => (
          <li key={item.label}>
            <button type="button" aria-pressed={focus === i} aria-controls={noteId} onClick={() => inspect(i)}>
              <span className="studio-point-number" aria-hidden="true">{i + 1}</span>{item.label}<Crosshair size={15} aria-hidden="true" />
            </button>
          </li>
        ))}</ol>
      </div>
      {screen.id === "receiving" && <div className="studio-related">
        <a className="inline-action" href="#lot-example">Try the two-lot sale <ArrowRight size={14} /></a>
      </div>}
      {screen.id === "reordering" && <div className="studio-related">
        <ScreenshotButton screen="forecast-review" className="inline-action" aria-label="Inspect a sample forecast"><Maximize2 size={14} />Sample forecast</ScreenshotButton>
        <SiteLink className="inline-action" href="/#forecast-alerts" aria-label="How forecasting alerts work">Forecasting alerts <ArrowRight size={14} /></SiteLink>
      </div>}
      {screen.id === "labels" && <div className="studio-related">
        <SiteLink className="inline-action" href="/#pricing">Compare plans <ArrowRight size={15} /></SiteLink>
      </div>}
    </div>
  </div>;
}
