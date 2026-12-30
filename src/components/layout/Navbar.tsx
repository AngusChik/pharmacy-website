"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Menu } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { NAV_LINKS } from "@/lib/constants";

export function TourHome() {
  return (
    <SiteLink href="/" className="tour-home" aria-label="Home · FUSUY">
      <ArrowLeft size={17} aria-hidden="true" />Home
      <span className="wordmark">FUSUY</span>
    </SiteLink>
  );
}

export function NavMenu({ className, label, summary, children }: {
  className: string;
  label: string;
  summary: ReactNode;
  children: ReactNode;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    function dismiss(event: PointerEvent) {
      if (element?.open && !element.contains(event.target as Node)) element.open = false;
    }
    function onEscape(event: KeyboardEvent) {
      if (element?.open && event.key === "Escape") {
        element.open = false;
        element.querySelector("summary")?.focus({ preventScroll: true });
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
    <details ref={menu} className={className} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary aria-label={label}>{summary}</summary>
      <div onClick={event => {
        if (menu.current && (event.target as Element).closest("a")) menu.current.open = false;
      }}>{children}</div>
    </details>
  );
}

export function Navbar({ onTour = false }: { onTour?: boolean }) {
  const links = NAV_LINKS.map(link => (
    <SiteLink key={link.href} href={link.href}
      aria-current={onTour && link.href === "/product-tour/" ? "page" : undefined}>
      {link.label}
    </SiteLink>
  ));
  return (
    <header className="masthead">
      <div className="site-wrap masthead-inner">
        {onTour ? <TourHome /> : <SiteLink href="/" className="wordmark" aria-label="FUSUY home">FUSUY</SiteLink>}
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <SiteLink className="action primary header-action" href="/#evaluation">
          <span>Evaluate FUSUY</span> <ArrowRight size={15} />
        </SiteLink>
        <NavMenu className="mobile-nav" label="Navigation menu" summary={<Menu size={21} />}>
          <nav aria-label="Mobile navigation">{links}</nav>
        </NavMenu>
      </div>
    </header>
  );
}
