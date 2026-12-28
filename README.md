# PharmSync

PharmSync's business website showcases pharmacy inventory and point-of-sale software. Run `npm ci` and `npm run dev` to preview it at `/pharmacy-website/`. `npm run build` exports the site to `out/` for the existing GitHub Pages workflow.

The product tour uses browser captures from the working pharmacy application with an isolated sample catalogue, sales and stock lots. Desktop and mobile captures live in `src/assets/screens/`. Capture the standard sidebar with store-specific messages removed. The homepage detail is a crop of the inventory capture. The custom branding example shows the dashboard header with fictional store details. Screenshots open in a shared in-page viewer with fit and actual-size controls.

Plan prices and the monthly/annual comparison are maintained in the pricing section and `src/lib/constants.ts`. Evaluation links lead to product walkthroughs and the buyer’s checklist.

The dedicated tour at `/pharmacy-website/product-tour/` follows a continuous scroll. Chapter links use `#tour-<id>` in the same order as the homepage tabs in `src/lib/product-screens.ts`. Each screen has two guided close-ups at `x` and `y` percentages of the original capture. The optional `frameWidth` keeps related fields together on phones. Scrolling moves between views, and numbered controls allow manual inspection. Reduced motion and short screens use the same chapters without pinning. The interactive sale follows Receiving at `#lot-example` and the order calculation follows Reordering at `#order-example`.

The software comparison cites Canadian vendor plans and shows the date the monthly CAD rates were checked.

The demand forecasting and alert sections use captures from Review Suggestions in the same application. The fabric bandage example uses a fictional transaction ledger. Its 30-day forecast of 30.63 packs, three-pack buffer, seven usable packs and four confirmed incoming packs produced a suggested order of 23.
