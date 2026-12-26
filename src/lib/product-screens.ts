import inventory from "@/assets/screens/inventory.webp";
import receiving from "@/assets/screens/receiving.webp";
import expiry from "@/assets/screens/expiry.webp";
import transactions from "@/assets/screens/transactions.webp";
import reordering from "@/assets/screens/reordering.webp";
import reports from "@/assets/screens/reports.webp";
import labels from "@/assets/screens/labels.webp";
import mobileInventory from "@/assets/screens/mobile-inventory.webp";
import brandedHeader from "@/assets/screens/branding-header.webp";

export const productScreens = [
  {
    id: "inventory", label: "Inventory", image: inventory,
    heading: "Find a product while the customer is still at the counter.",
    detail: "Search by name or barcode to see the quantity on hand, its department and the next expiry date. Open the product when you need the underlying lot details.",
    alt: "Inventory list with product names, barcodes, departments, quantities on hand and expiry dates.",
  },
  {
    id: "receiving", label: "Receiving", image: receiving,
    heading: "Keep two deliveries of the same product distinct.",
    detail: "Scan the barcode, choose the incoming lot and enter the quantity received. A later shipment can keep its own expiry date under the same product.",
    alt: "Check-in workspace showing a scanned product, its lots, quantity received and stock movement history.",
  },
  {
    id: "expiry", label: "Stock expiry", image: expiry,
    heading: "Give staff a shelf list they can act on.",
    detail: "Find expired or short-dated lots, collect the affected stock and review the quantities before removal. Recorded losses can feed a business loss report.",
    alt: "Stock Expiry workspace with a collection draft and a matching expired vitamin lot.",
  },
  {
    id: "transactions", label: "Transactions", image: transactions,
    heading: "Trace a sale after the shift has changed.",
    detail: "Look up a completed transaction by day and open its details. Authorized staff can preview a correction while keeping a record of the original sale.",
    alt: "Transactions workspace showing recorded sales and the controls for reviewing activity by day.",
  },
  {
    id: "reordering", label: "Reordering", image: reordering,
    heading: "Decide what to replenish before placing the order.",
    detail: "Review recently purchased items, current stock and suggested quantities together. Staff can adjust quantities and check the supplier order preview before sending it.",
    alt: "Recently Purchased table with stock, suggested quantities and editable order quantities.",
  },
  {
    id: "reports", label: "Reports", image: reports,
    heading: "See what moved and what the day brought in.",
    detail: "Review sales, gross profit and order counts for a selected day. Compare the trend, inspect the figures and open saved reports when you need them.",
    alt: "Daily Report showing sales, gross profit, order count, a seven-day sales chart and comparisons.",
  },
  {
    id: "labels", label: "Labels", image: labels,
    heading: "Finish one shelf-label run across workstations.",
    detail: "Staff add products to the shared queue, check the number of copies and preview the sheet before generating the print PDF.",
    alt: "Shared label queue next to a print sheet preview containing three example product labels.",
  },
] as const;

export const screenshots = [
  ...productScreens,
  {
    id: "mobile-inventory", label: "Mobile inventory", image: mobileInventory,
    alt: "Mobile inventory with product search, stock totals, a product list and bottom navigation.",
  },
  {
    id: "branding", label: "Custom branding", image: brandedHeader,
    alt: "Sample Pharmacy’s teal logo, name and contact details above its inventory totals.",
  },
] as const;

export type ScreenshotId = (typeof screenshots)[number]["id"];
