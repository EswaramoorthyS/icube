# ICube — Materials Trade Desk

A rework of the ICube Traders site into a live buy/sell desk for physical materials. Every trade is priced on verified **quality** and order **quantity**, then landed with city-to-city or cross-border freight, duty, taxes and Incoterm responsibilities.

Built with Create React App (React 19) and MUI 7 (used for the theme provider, CSS baseline, slider, snackbar and alert only). Everything else is a custom design system in `src/styles/`.

## What's inside

| Area | Details |
| --- | --- |
| **Market board** | 16 materials across metals, construction, fasteners, components, marine, missile & aerospace, agri and softs — each with bespoke animated SVG product artwork, indicative price, change % and sparkline. Category cards filter the catalogue, and you can switch between grid cards and a compact product list. Pick any product to load it into the desk. |
| **Trade desk** | Product spotlight with artwork, specs and an animated trade-flow diagram (factory → freight → customs → delivered). Buy or sell with three quality grades per material (price multiplier + 0–100 score) and per-material volume tiers. Quantity stepper, presets and slider with a live quote. |
| **Shipments & import** | Origin/destination by country and city, 36 cities across 9 countries. Distance from coordinates × mode route factor, transit time, chargeable weight, freight mode, Incoterm split and import checklist. |
| **Order book** | Seeded and newly placed orders with quality, quantity, route, value and status. |
| **Picture-in-picture** | Live compact board via the Document Picture-in-Picture API, with an in-page floating fallback when the API is unavailable. The board updates as the quote changes. |
| **Mouse FX** | Trailing ring/dot cursor, click ripples, hero constellation canvas that reacts to the pointer, card spotlight and terminal tilt. All disabled for coarse pointers / `prefers-reduced-motion`. |
| **Currency** | Defaults to **INR (₹)** and switches between INR, USD, EUR or AED. All pricing logic runs in USD and is converted at render time. |

## Business logic (`src/lib/trade.js`)

All calculations are pure functions covered by `src/lib/trade.test.js`.

**Quality & quantity pricing**

- `goodsValue = basePrice × qty × grade.multiplier × (1 − tier.discount)` (rounded)
- Volume tiers are defined per material and unlock as quantity increases, lowering the effective unit price.
- **Sell side:** `grossOffer = basePrice × qty × grade.multiplier × (1 + tier.discount)`, then a 2.5% platform fee (`BID_SPREAD`) is deducted to give the net payout.

**Routing & freight**

- Distance: haversine between city coordinates × the mode's route factor (35 km for same-city).
- Chargeable weight: `qty × weightKgPerUnit × 1.06` packaging factor.
- Domestic routes allow **road / rail**; cross-border routes allow **sea / air**. If a route changes between domestic and international, the mode is normalized automatically.
- `freight = max(mode.minFee, mode.baseFee + chargeableKg × distanceKm × mode.ratePerKgKm)`
- `transitDays = baseDays + distanceKm / speedKmDay (+ borderDays for cross-border)`

**Import & landed cost**

- Origin handling for exports (0.6% of goods, min $90).
- Transit insurance: 0.5% of goods + freight.
- `CIF = goods + freight + insurance`.
- Import duty: destination country's rate for the material's duty class × CIF (cross-border only).
- Tax (GST / VAT / sales tax): destination rate × (CIF + duty) for imports, or × (goods + freight) domestically.
- Destination charges: terminal fee + clearance + duty processing + last-mile handling.
- **Landed total** = goods + origin handling + freight + insurance + duty + tax + destination charges.
- **Incoterms** (EXW, FOB, CIF, DDP) change which charges the seller arranges versus the buyer; the landed total itself does not change. Domestic movements behave as DDP.

> Indicative estimates for demonstration only. Duty/tax figures are not customs advice.

## Scripts

```bash
npm install        # install dependencies
npm start          # dev server on http://localhost:3000
npm test           # unit + component tests (CI=true for a single run)
npm run build      # production bundle in build/
```

On Windows PowerShell, use `npm.cmd` if script execution is restricted.

## Deployment

- `master` is the production branch for the Vercel project `icube-h224` (aliases `icube-h224.vercel.app`, `www.icubetraders.com` and its other production domains).
- GitHub branch protection on `master` blocks direct pushes, force pushes and deletions, including for admins. Every change lands through a pull request (0 required approvals, so the repo owner can merge their own PRs).
- Every push or merge to `master` triggers a Vercel **Production** deployment from that commit.

## Project structure

```
public/                  index.html (fonts, title, meta), manifest
src/
  App.js                 state wiring, Document PiP portal, snackbar
  data/materials.js      materials, grades, tiers, cities, countries, duties, modes, Incoterms
  lib/trade.js           pricing, freight, duty/VAT landed cost, orders, formatting
  lib/trade.test.js      unit tests for the business logic
  hooks/useCountUp.js    stat count-up hook
  components/desk/       TopBar, Ticker, Hero, MarketBoard, MaterialArt, TradeDesk,
                         ShipmentPlanner, OrdersPanel, PipBoard, MouseFX,
                         ParticleField, Sparkline, Icons, Footer
  styles/                design tokens + per-section stylesheets (incl. art.css)
```
