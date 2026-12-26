import { ArrowUpRight, Boxes, CalendarClock, ScanLine } from "lucide-react";

const highlights = [
  { Icon: ScanLine, title: "Barcode receiving", text: "Assign stock to the right lot", target: "receiving" },
  { Icon: CalendarClock, title: "Expiry control", text: "Find the next stock to pull", target: "expiry" },
  { Icon: Boxes, title: "Reorder planning", text: "Review suggested quantities", target: "reordering" },
];

export function FeatureGrid() {
  return (
    <nav className="highlights" id="features" aria-label="Featured software capabilities">
      <div className="site-wrap highlight-grid">
        {highlights.map(({ Icon, title, text, target }) => (
          <a key={target} href={"#tour-" + target}>
            <Icon className="highlight-icon" size={24} strokeWidth={1.7} />
            <span><strong>{title}</strong><small>{text}</small></span><ArrowUpRight className="highlight-arrow" size={16} />
          </a>
        ))}
      </div>
    </nav>
  );
}
