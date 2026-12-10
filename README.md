# Good Heart

**Concept e-commerce store for handmade Y2K / coquette beaded necklaces.**
A portfolio piece by **Juliana Mejia** (UX/UI design + frontend development).

Live demo: https://jikyu0.github.io/Good-heart/

> **Concept store.** No real products are sold and no payment is ever processed. Product and banner imagery was generated with AI. Contact details (+57 300 000 0000, hola@goodheart.example) and testimonials are fictional.

## Features

| Area | What works |
| --- | --- |
| **Home** | Hero, perks strip, "New in" row, Dreamy Collection band, shop-by-mood tiles, brand story, illustrative testimonials, newsletter with client-side validation and a success state (no network). |
| **Shop** (`/shop`) | 10 bilingual products in COP (`Intl`, `es-CO`). Filters for style, metal tone and price range, four sort orders, accent-insensitive text search, and an empty state. Every filter is mirrored in the URL query (`?style=celestial&metal=gold&sort=price-asc&q=luna`). Cards swap to the macro photo on hover or focus, and offer quick add and a wishlist heart. |
| **Product** (`/product/:slug`) | Gallery with main and detail images. Zoom follows the cursor on hover, toggles on tap, and works from the keyboard (Enter toggles, arrow keys pan, Esc resets). Chain length 35/40/45 cm adjusts the price. Quantity is capped by stock already in the bag. Accordion for materials & care, shipping and returns. Related products and a 404 state. |
| **Bag** | Focus-trapped drawer and a full `/cart` page with quantity updates, removal, free-shipping progress, and discount codes (`GOODHEART10` = 10 %, `SPARKLE15` = 15 % over $ 200.000, with invalid-code messages). Persisted. |
| **Checkout** | Three steps with a progress indicator: contact & shipping (Colombian departments → cities, validation), shipping method (standard, free over $ 150.000, or express), and a card form. The card form runs a Luhn check, detects the brand (Visa / Mastercard / Amex), checks the expiry date and the CVC length. |
| **Orders** | Confirmation with order number, summary and estimated delivery window (business days). "My orders" history. **Only the card brand and last 4 digits are stored.** |
| **Wishlist / Contact** | Persisted wishlist. Contact form with validation and a demo success state. |
| **i18n** | Spanish by default, English switch. The choice is persisted, and `<html lang>`, the page title and the meta description update with it. |

### Demo payment

```
Card:   4242 4242 4242 4242   (any future expiry, any 3-digit CVC)
Amex:   3782 822463 10005     (4-digit CVC)
```

Nothing leaves the browser: there are no network calls. Orders live in `localStorage`.

## Design

- **Identity:** Y2K coquette done as an editorial look. Pink chrome, four-point sparkles (a custom SVG matching the logo star), soft blush → lilac gradients and glossy chrome surfaces, used sparingly.
- **Type:** *Instrument Serif* (display, with italics for accents) + *Manrope* (UI).
- **Tokens** (`src/styles/global.css`, Tailwind 4 `@theme`): `blush-50…700`, `lilac-50…700`, `cream`, `ink` / `ink-soft`, `chrome-50…500`, plus shadows (`glow`, `soft`, `chrome`) and easing.
- **Accessibility:** text pairs meet WCAG AA (ink on cream 15.9:1, ink-soft 7.6:1, blush-600 5.4:1). The app has landmarks and a skip link, labels on every input, and visible focus rings. The cart drawer traps focus, closes on Esc and returns focus to the trigger. A polite live region announces cart and wishlist changes. Product images have bilingual alt text, and reduced-motion preferences are respected (CSS and `MotionConfig`).

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 (`@tailwindcss/vite`) · React Router 7 (browser routing) · Zustand (+ `persist`) · i18next / react-i18next · Motion · Lucide · Vitest + Testing Library + jsdom · ESLint.

## Architecture

Screaming architecture by feature. Pure logic lives in plain modules with unit tests, and UI is kept thin.

```
src/
  app/                 composition root: routes (lazy, code-split), layout, header, 404
  features/
    catalog/           product data, filters/sort/search (URL <-> state), cards, shop page
    product/           chain-length pricing, gallery, product page
    cart/              cart lines, totals/shipping/discounts, store, drawer, cart page
    checkout/          card validation (Luhn/brand/expiry/CVC), shipping form, delivery dates, steps
    orders/            order store, order numbers, confirmation + history pages
    wishlist/          wishlist store + page
    home/              landing sections, newsletter
    contact/           contact page
  shared/
    i18n/              i18next setup + ES/EN resources (EN typed against ES for parity)
    layout/            footer, language switch, live region, skip link, scroll restore
    lib/               money, dates, validation, assets (BASE_URL), page meta, focus trap
    ui/                buttons, fields, stepper, accordion, sparkle, page header…
  test/                setup + app render helper
```

## GitHub Pages

`vite.config.ts` sets `base: '/Good-heart/'`. Public assets are resolved through `import.meta.env.BASE_URL`. The build copies `index.html` to `404.html`, so deep links such as `/Good-heart/product/heart` load the SPA, and React Router (with `basename`) resolves them. The workflow in `.github/workflows/deploy.yml` runs lint → test → build on Node 22.

## Scripts

```bash
npm install
npm run dev     # http://localhost:5173/Good-heart/
npm test        # Vitest (unit + component + checkout flow)
npm run lint
npm run build   # type-check + production build (dist/, incl. 404.html)
```
