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
    chapterTitle: "Is it on the shelf?",
    detail: "Search by name or barcode to see the quantity on hand, its department and the next expiry date. Open the product when you need the underlying lot details.",
    inspect: [
      { label: "Find a product", x: 31, y: 12, text: "Scan a barcode or enter a product name here. The department filter beside the search field narrows the list." },
      { label: "Check stock and expiry", x: 73, y: 31, text: "The first row shows 24 units of acetaminophen 500 mg. Its next expiry is June 24, 2027, so the counter team can check both details in one place." },
    ],
    alt: "Inventory list with product names, barcodes, departments, quantities on hand and expiry dates.",
  },
  {
    id: "receiving", label: "Receiving", image: receiving,
    heading: "Keep two deliveries of the same product distinct.",
    chapterTitle: "Check in a delivery.",
    detail: "Scan the barcode, choose the incoming lot and enter the quantity received. A later shipment can keep its own expiry date under the same product.",
    inspect: [
      { label: "Match the incoming lot", x: 58, y: 40, text: "The saved lot, LOT-1201, has a June 24, 2027 expiry. Staff can select it for a matching pack or start a new lot for a different expiry." },
      { label: "Preview the new count", x: 36, y: 90, text: "The receipt preview shows how one incoming unit would change stock from 24 to 25 before the team records it." },
    ],
    alt: "Check-in workspace showing a scanned product, its lots, quantity received and stock movement history.",
  },
  {
    id: "transactions", label: "Transactions", image: transactions,
    heading: "Trace a sale after the shift has changed.",
    chapterTitle: "Trace a counter sale.",
    detail: "Look up a completed transaction by day and open its details. Authorized staff can preview a correction while keeping a record of the original sale.",
    inspect: [
      { label: "Choose the date range", x: 84, y: 34, text: "Choose a date range, jump to today or see all sales. The list below groups matching transactions by day." },
      { label: "Read the sale record", x: 74, y: 54, frameWidth: 39, text: "The December 26 entry records a completed $10.16 sale. View opens its details so staff can follow up on the original transaction." },
    ],
    alt: "Transactions workspace showing recorded sales and the controls for reviewing activity by day.",
  },
  {
    id: "reordering", label: "Reordering", image: reordering,
    heading: "Decide what to replenish before placing the order.",
    chapterTitle: "Build the next order.",
    detail: "Review suggested quantities alongside current stock. PharmSync forecasts demand from past transactions and accounts for usable lots, supplier timing and confirmed deliveries. Staff can adjust quantities before sending the supplier order.",
    inspect: [
      { label: "Compare purchases and stock", x: 66, y: 65, text: "The vitamin B12 row shows 12 units bought in the last 60 days and two currently in stock. The buyer can compare purchase history with the shelf count." },
      { label: "Read the order decision", x: 82, y: 40, text: "Hand cream has five units on hand and a manual order for two. Review flags and order quantities appear in the same column." },
    ],
    alt: "Recently Purchased table with stock, suggested quantities and editable order quantities.",
  },
  {
    id: "expiry", label: "Stock expiry", image: expiry,
    heading: "Give staff a shelf list they can act on.",
    chapterTitle: "Pull an expired lot.",
    detail: "Find expired or short-dated lots, collect the affected stock and review the quantities before removal. Recorded losses can feed a business loss report.",
    inspect: [
      { label: "Find the overdue lot", x: 27, y: 53, frameWidth: 34, text: "The vitamin D3 lot is 12 days overdue with four units at risk. Staff can use the product and barcode to locate it on the shelf." },
      { label: "Review the collection", x: 72, y: 15, text: "The collection starts at zero. Staff add the affected stock and review the quantities they gathered before recording the loss." },
    ],
    alt: "Stock Expiry workspace with a collection draft and a matching expired vitamin lot.",
  },
  {
    id: "reports", label: "Reports", image: reports,
    heading: "See what moved and what the day brought in.",
    chapterTitle: "Read the day’s figures.",
    detail: "Review sales, gross profit and order counts for a selected day. Compare the trend, inspect the figures and open saved reports when you need them.",
    inspect: [
      { label: "Read the daily totals", x: 23, y: 17, frameWidth: 33, text: "On this sample day, one order brought in $8.99 in net sales and $3.60 in gross profit. The figures appear together at the top of the report." },
      { label: "Compare the week", x: 35, y: 45, frameWidth: 53, text: "The seven-day chart puts today’s sales beside the previous six days. Select Exact figures to read the numbers behind each bar." },
    ],
    alt: "Daily Report showing sales, gross profit, order count, a seven-day sales chart and comparisons.",
  },
  {
    id: "labels", label: "Labels", image: labels,
    heading: "Finish one shelf-label run across workstations.",
    chapterTitle: "Prepare the shelf labels.",
    detail: "Staff add products to the shared queue, check the number of copies and preview the sheet before generating the print PDF.",
    inspect: [
      { label: "Set the copy counts", x: 48, y: 23, text: "Three products are in the shared queue. Each is set to two copies, making six shelf labels for this print run." },
      { label: "Inspect the print sheet", x: 79, y: 28, text: "The sheet preview places the six labels on the page with prices and barcodes. Staff can check the layout before generating the PDF." },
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
