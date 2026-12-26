import inventory from "@/assets/screens/inventory.webp";
import receiving from "@/assets/screens/receiving.webp";
import expiry from "@/assets/screens/expiry.webp";
import transactions from "@/assets/screens/transactions.webp";
import reordering from "@/assets/screens/reordering.webp";
import reports from "@/assets/screens/reports.webp";
import labels from "@/assets/screens/labels.webp";
import mobileInventory from "@/assets/screens/mobile-inventory.webp";
import brandedHeader from "@/assets/screens/branding-header.webp";
import forecastHistory from "@/assets/screens/forecast-history.webp";
import forecastReview from "@/assets/screens/forecast-review.webp";
import forecastPriorities from "@/assets/screens/forecast-priorities.webp";

export const productScreens = [
  {
    id: "inventory", label: "Inventory", image: inventory,
    heading: "Find a product while the customer is still at the counter.",
    detail: "Search by name or barcode to see the quantity on hand, its department and the next expiry date. Open the product when you need the underlying lot details.",
    inspect: [
      "Find a familiar product by scanning its barcode or filtering by department.",
      "Read the stock count and next expiry together before sending someone to the shelf.",
    ],
    alt: "Inventory list with product names, barcodes, departments, quantities on hand and expiry dates.",
  },
  {
    id: "receiving", label: "Receiving", image: receiving,
    heading: "Keep two deliveries of the same product distinct.",
    detail: "Scan the barcode, choose the incoming lot and enter the quantity received. A later shipment can keep its own expiry date under the same product.",
    inspect: [
      "Match the lot number and expiry on the pack to an existing lot, or start a new one.",
      "Check the recorded stock movement beside the delivery before moving to the next item.",
    ],
    alt: "Check-in workspace showing a scanned product, its lots, quantity received and stock movement history.",
  },
  {
    id: "transactions", label: "Transactions", image: transactions,
    heading: "Trace a sale after the shift has changed.",
    detail: "Look up a completed transaction by day and open its details. Authorized staff can preview a correction while keeping a record of the original sale.",
    inspect: [
      "Choose the sale date and open the transaction to review the items and quantities.",
      "Use the recorded sale amounts when a customer asks about a previous purchase.",
    ],
    alt: "Transactions workspace showing recorded sales and the controls for reviewing activity by day.",
  },
  {
    id: "reordering", label: "Reordering", image: reordering,
    heading: "Decide what to replenish before placing the order.",
    detail: "Review suggested quantities alongside current stock. PharmSync forecasts demand from past transactions and accounts for usable lots, supplier timing and confirmed deliveries. Staff can adjust quantities before sending the supplier order.",
    inspect: [
      "Compare the suggested quantity with stock on the shelf and units already due from the supplier.",
      "Open the demand history behind an alert, then review the quantity and timing before placing an order.",
    ],
    alt: "Recently Purchased table with stock, suggested quantities and editable order quantities.",
  },
  {
    id: "expiry", label: "Stock expiry", image: expiry,
    heading: "Give staff a shelf list they can act on.",
    detail: "Find expired or short-dated lots, collect the affected stock and review the quantities before removal. Recorded losses can feed a business loss report.",
    inspect: [
      "Match the flagged lot to the expiry printed on the package.",
      "Use the collection draft to check how many units came off the shelf before recording the loss.",
    ],
    alt: "Stock Expiry workspace with a collection draft and a matching expired vitamin lot.",
  },
  {
    id: "reports", label: "Reports", image: reports,
    heading: "See what moved and what the day brought in.",
    detail: "Review sales, gross profit and order counts for a selected day. Compare the trend, inspect the figures and open saved reports when you need them.",
    inspect: [
      "Read sales and gross profit side by side for the selected day.",
      "Compare the daily figures with the seven-day chart before opening the report history.",
    ],
    alt: "Daily Report showing sales, gross profit, order count, a seven-day sales chart and comparisons.",
  },
  {
    id: "labels", label: "Labels", image: labels,
    heading: "Finish one shelf-label run across workstations.",
    detail: "Staff add products to the shared queue, check the number of copies and preview the sheet before generating the print PDF.",
    inspect: [
      "Check product names, barcodes, prices and copy counts in the shared queue.",
      "Look at the sheet preview to see where each shelf label will print.",
    ],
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
  {
    id: "forecast-history", label: "Demand history", image: forecastHistory,
    alt: "Fabric bandages in the sample catalogue. The 90-day, 180-day and annual sales histories each indicate about 31 packs needed per month.",
  },
  {
    id: "forecast-review", label: "Order recommendation", image: forecastReview,
    alt: "PharmSync suggests ordering 23 packs of fabric bandages soon. Seven are on hand, four are incoming and coverage is about eight open days.",
  },
  {
    id: "forecast-priorities", label: "Forecast alert board", image: forecastPriorities,
    alt: "Review Suggestions groups sample products into Order now, Order soon, Wait for now and Needs attention, with a recommendation and coverage for each item.",
  },
] as const;

export type ScreenshotId = (typeof screenshots)[number]["id"];
