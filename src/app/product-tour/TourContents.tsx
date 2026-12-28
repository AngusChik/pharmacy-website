"use client";

import { useEffect, useRef, useState } from "react";
import { Boxes, CalendarClock, ChartColumn, PackageOpen, ReceiptText, ShoppingCart, Tags } from "lucide-react";
import { productScreens } from "@/lib/product-screens";

const icons = { inventory: Boxes, receiving: PackageOpen, transactions: ReceiptText, reordering: ShoppingCart, expiry: CalendarClock, reports: ChartColumn, labels: Tags };

export function TourContents() {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const menu = nav.current;
    if (!menu) return;
    const entries = Array.from(menu.querySelectorAll("a"), link => ({
      link, section: document.getElementById(link.hash.slice(1)),
    }));
    let previous: HTMLAnchorElement | null = null;
    let frame = 0;

    function update() {
      frame = 0;
      if (!menu) return;
      const readingLine = menu.getBoundingClientRect().bottom + 48;
      let active = entries[0].link;
      for (const { link, section } of entries) {
        if (section && section.getBoundingClientRect().top > readingLine) break;
        active = link;
      }
      if (active === previous) return;
      previous = active;
      setCurrent(active.hash);
      // Keep the current link in the mobile strip without moving the document.
      const left = active.offsetLeft - 4;
      const right = active.offsetLeft + active.offsetWidth + 4;
      if (left < menu.scrollLeft) menu.scrollLeft = left;
      else if (right > menu.scrollLeft + menu.clientWidth) menu.scrollLeft = right - menu.clientWidth;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function resize() {
      previous = null;
      schedule();
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <nav className="studio-contents" id="tour-contents" aria-label="Tour sections" ref={nav}>
    {productScreens.map(screen => {
      const Icon = icons[screen.id];
      const href = "#tour-" + screen.id;
      return <a key={screen.id} href={href} aria-current={current === href ? "location" : undefined}>
        <Icon size={17} aria-hidden="true" />{screen.label}
      </a>;
    })}
  </nav>;
}
