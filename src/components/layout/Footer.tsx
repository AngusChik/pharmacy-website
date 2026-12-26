import { FOOTER_COLUMNS } from "@/lib/constants";
import { SiteLink } from "@/components/ui/SiteLink";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap footer-grid">
        <div><SiteLink href="/" className="wordmark">Pharm<span>Sync</span></SiteLink><p>Inventory and point-of-sale software for pharmacy teams.</p></div>
        {FOOTER_COLUMNS.map(column => <nav key={column.heading} aria-label={column.heading}><h3>{column.heading}</h3>
          {column.links.map(link => <SiteLink key={link.href} href={link.href}>{link.label}</SiteLink>)}</nav>)}
      </div>
      <div className="site-wrap footer-bottom"><span>© 2026 PharmSync</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
