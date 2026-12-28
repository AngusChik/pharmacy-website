"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowRight, Maximize2, RotateCcw } from "lucide-react";
import { ScreenshotButton } from "@/components/ui/ScreenshotViewer";
import { SiteLink } from "@/components/ui/SiteLink";
import type { productScreens } from "@/lib/product-screens";

type Screen = (typeof productScreens)[number];

// Interpolate between full-frame and the two close-ups. Clamp each pan so that
// no edge of the original screenshot ever comes into the middle of the frame.
function camera(screen: Screen, phone: boolean) {
  const [a, b] = screen.inspect.map(point => {
    const zoom = phone ? ("frameWidth" in point ? 100 / point.frameWidth : 3.9) : 2.1;
    const pan = (percent: number) => Math.min(0, Math.max(100 - 100 * zoom, 50 - percent * zoom));
    return { x: pan(point.x), y: pan(point.y), magnify: zoom - 1 };
  });
  const prefix = phone ? "--phone-" : "--desktop-";
  return {
    [prefix + "x"]: `calc(${a.x}% * var(--a) + ${b.x}% * var(--b))`,
    [prefix + "y"]: `calc(${a.y}% * var(--a) + ${b.y}% * var(--b))`,
    [prefix + "zoom"]: `calc(1 + ${a.magnify} * var(--a) + ${b.magnify} * var(--b))`,
  };
}

export function GuidedChapter({ screen, number, step }: { screen: Screen; number: number; step: number }) {
  const [manual, setManual] = useState<{ at: number; view: number } | null>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  // A manual choice lasts until scrolling takes the visitor to the next detail.
  if (manual && manual.at !== step) setManual(null);
  const view = manual?.view ?? step;
  const noteId = "tour-" + screen.id + "-note";
  const lens = {
    aspectRatio: screen.image.width + " / " + screen.image.height,
    ...camera(screen, false), ...camera(screen, true),
  } as CSSProperties;

  function inspect(point: number) {
    setManual({ at: step, view: view === point ? 0 : point });
  }

  function resetView() {
    pins.current[view - 1]?.focus({ preventScroll: true });
    setManual({ at: step, view: 0 });
  }

  return <section className="studio-chapter" id={"tour-" + screen.id} aria-labelledby={screen.id + "-title"}>
    <div className="chapter-track">
      <div className="chapter-scene">
        <div className="chapter-layout">
          <header className="chapter-heading">
            <p className="scene-label"><span>0{number}</span>{screen.label}</p>
            <h2 id={screen.id + "-title"}>{screen.chapterTitle}</h2>
          </header>
          <figure className="studio-window">
            <div className="studio-shot" style={lens} data-manual={manual?.view}>
              <Image className="studio-image" src={screen.image} alt={screen.alt} loading={number === 1 ? "eager" : "lazy"} sizes="(max-width: 820px) 95vw, 65vw" />
              <ScreenshotButton className="studio-open-image" screen={screen.id}><span className="sr-only">Enlarge {screen.label} screenshot</span></ScreenshotButton>
              <div className="studio-pins">
                {screen.inspect.map((item, i) => (
                  <button key={item.label} className="studio-pin" type="button" hidden={view !== 0 && view !== i + 1}
                    ref={pin => { pins.current[i] = pin; }}
                    aria-label={"Inspect " + item.label} aria-pressed={view === i + 1} aria-controls={noteId}
                    style={{ left: item.x + "%", top: item.y + "%" }} onClick={() => inspect(i + 1)}>
                    <span>{i + 1}</span>
                  </button>
                ))}
              </div>
            </div>
            <figcaption className="studio-toolbar">
              <span className="studio-sample">{screen.label} · Sample data</span>
              <div className="studio-tools">
                {view !== 0 && <button type="button" onClick={resetView} aria-label="Reset to the whole screen"><RotateCcw size={15} /><span>Reset</span></button>}
                <ScreenshotButton screen={screen.id} aria-label={"Open full " + screen.label + " screenshot"}><Maximize2 size={15} /><span>Expand</span></ScreenshotButton>
              </div>
            </figcaption>
          </figure>
          <div className="studio-guide">
            <div className="studio-chapter-detail" id={noteId} aria-live={manual ? "polite" : "off"} aria-atomic="true">
              {[screen.tourSummary, ...screen.inspect.map(item => item.text)].map((text, i) =>
                <p key={text} aria-hidden={i !== view}>{text}</p>)}
            </div>
            <div className="tour-notes">
              <ol aria-label={"Guided close-ups for " + screen.label}>{screen.inspect.map((item, i) => (
                <li key={item.label}>
                  <button type="button" aria-pressed={view === i + 1} aria-controls={noteId} onClick={() => inspect(i + 1)}>
                    <span className="studio-point-number" aria-hidden="true">{i + 1}</span>{item.label}
                  </button>
                </li>
              ))}</ol>
            </div>
            {screen.id === "receiving" && <a className="inline-action" href="#lot-example">Try the two-lot sale <ArrowDown size={15} /></a>}
            {screen.id === "reordering" && <a className="inline-action" href="#order-example">See the forecast <ArrowDown size={15} /></a>}
            {screen.id === "labels" && <SiteLink className="inline-action" href="/#pricing">Compare plans <ArrowRight size={15} /></SiteLink>}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
