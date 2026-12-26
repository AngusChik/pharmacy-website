"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const onTour = usePathname().replace(/\/$/, "") === "/product-tour";
  const mobile = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = mobile.current;
    if (!menu) return;
    function dismiss(event: PointerEvent) {
      if (menu && !menu.contains(event.target as Node)) menu.open = false;
    }
    function onEscape(event: KeyboardEvent) {
      if (menu?.open && event.key === "Escape") {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <header className="masthead">
      <div className="site-wrap masthead-inner">
        <SiteLink href="/" className="wordmark" aria-label="PharmSync home">Pharm<span>Sync</span></SiteLink>
        <nav className="desktop-nav" aria-label="Main navigation">{NAV_LINKS.map(link => <SiteLink key={link.href} href={link.href} aria-current={onTour && link.href === "/product-tour/" ? "page" : undefined}>{link.label}</SiteLink>)}</nav>
        <SiteLink className="action primary header-action" href="/#evaluation">Evaluate PharmSync <ArrowRight size={15} /></SiteLink>
        <details ref={mobile} className="mobile-nav">
          <summary aria-label="Navigation menu"><Menu size={21} /></summary>
          <nav aria-label="Mobile navigation">{NAV_LINKS.map(link => <SiteLink key={link.href} href={link.href} aria-current={onTour && link.href === "/product-tour/" ? "page" : undefined} onClick={() => { if (mobile.current) mobile.current.open = false; }}>{link.label}</SiteLink>)}</nav>
        </details>
      </div>
    </header>
  );
}
