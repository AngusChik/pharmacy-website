# PharmSync

PharmSync's business website showcases pharmacy inventory and point-of-sale software. Run `npm ci` and `npm run dev` to preview it at `/pharmacy-website/`. `npm run build` exports the site to `out/` for the existing GitHub Pages workflow.

The product tour uses browser captures from the working pharmacy application with an isolated sample catalogue, sales and stock lots. Desktop and mobile captures live in `src/assets/screens/`. Capture the standard sidebar with store-specific messages removed. The homepage detail is a crop of the inventory capture. The custom branding example shows the dashboard header with fictional store details. Screenshots open in a shared in-page viewer with fit and actual-size controls.

Plan prices and the monthly/annual comparison are maintained in the pricing section and `src/lib/constants.ts`. Evaluation links lead to product walkthroughs and the buyer’s checklist.
