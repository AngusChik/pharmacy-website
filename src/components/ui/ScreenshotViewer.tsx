"use client";

import Image from "next/image";
import { ArrowLeft, Minimize2, X, ZoomIn } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { screenshots, type ScreenshotId } from "@/lib/product-screens";
import { OrderRecommendation, type ForecastView } from "./OrderRecommendation";

type OpenScreenshot = (id: ScreenshotId, trigger: HTMLButtonElement) => void;
const ScreenshotContext = createContext<OpenScreenshot | null>(null);

export function ScreenshotButton({ screen, children, className = "", "aria-label": label }: {
  screen: ScreenshotId;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  const open = useContext(ScreenshotContext);
  if (!open) throw new Error("ScreenshotButton requires a ScreenshotViewer.");
  return (
    <button type="button" className={`screenshot-trigger ${className}`.trim()} aria-label={label}
      aria-haspopup="dialog" aria-controls="screenshot-preview" onClick={event => open(screen, event.currentTarget)}>
      {children}
    </button>
  );
}

export function ScreenshotViewer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<ScreenshotId | null>(null);
  const [actualSize, setActualSize] = useState(false);
  const [view, setView] = useState<ForecastView>("forecast-review");
  const [original, setOriginal] = useState(false);
  const sample = active === "forecast-review";
  const preview = sample && !original;
  const screen = screenshots.find(item => item.id === (sample ? view : active));

  useEffect(() => {
    if (!active || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    closeButton.current?.focus({ preventScroll: true });
  }, [active, preview]);

  function open(id: ScreenshotId, trigger: HTMLButtonElement) {
    opener.current = trigger;
    setActive(id);
  }

  function onClose() {
    setActive(null);
    setView("forecast-review");
    setOriginal(false);
    setActualSize(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  return (
    <ScreenshotContext.Provider value={open}>
      {children}
      <dialog id="screenshot-preview" ref={dialog} className="screenshot-dialog" data-order-preview={preview} aria-labelledby="screenshot-title"
        style={screen && {
          "--image-width": screen.image.width + "px",
          "--image-ratio": screen.image.width / screen.image.height,
        } as CSSProperties}
        onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {preview ? <OrderRecommendation view={view} onView={setView} closeRef={closeButton}
          onClose={() => dialog.current?.close()} onScreenshot={() => setOriginal(true)} />
        : screen && <div className="screenshot-panel">
          <div className="screenshot-toolbar">
            {sample && <button type="button" aria-label="Back to order example" title="Back to order example"
              onClick={() => { setOriginal(false); setActualSize(false); }}><ArrowLeft size={18} /></button>}
            <h2 id="screenshot-title">{screen.label}</h2>
            <button type="button" onClick={() => {
              viewport.current?.scrollTo(0, 0);
              setActualSize(!actualSize);
            }}>
              {actualSize ? <Minimize2 size={16} /> : <ZoomIn size={16} />}
              {actualSize ? "Fit to screen" : "Actual size"}
            </button>
            <button ref={closeButton} type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <div className="screenshot-viewport" ref={viewport} data-actual-size={actualSize}
            tabIndex={actualSize ? 0 : undefined} role={actualSize ? "region" : undefined}
            aria-label={actualSize ? "Scrollable full-size screenshot" : undefined}>
            <Image src={screen.image} alt={screen.alt} loading="eager" />
          </div>
        </div>}
      </dialog>
    </ScreenshotContext.Provider>
  );
}
