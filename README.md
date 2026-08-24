# GOOD HEART

GOOD HEART is a boutique digital collection of delicate necklaces inspired by butterflies, hearts, flowers, and coquette style. The experience pairs an editorial visual identity with accessible product discovery and a persistent demonstration shopping bag.

![GOOD HEART home page](public/good-heart-preview.png)

## Features

- Responsive editorial home page and complete product collection
- Product search and sorting by name or price
- Individual product routes with quantity selection and related pieces
- Shopping bag with quantity controls, removal, clear confirmation, totals, and browser persistence
- Accessible mobile navigation, focus states, form feedback, status messages, and reduced-motion support
- Honest contact form demonstration with client-side validation
- GitHub Pages-compatible routing and deployment workflow
- Unit-tested shopping bag logic

## Technology

React, TypeScript, Vite, React Router, Context API with `useReducer`, localStorage, Lucide React, custom responsive CSS, ESLint, and Vitest.

## Architecture

Product data lives in `src/data/products.ts`. Shopping bag state and pure reducer logic are separated under `src/context`. Reusable layout and product UI live in `src/components`, routes in `src/pages`, editable site details in `src/config`, and design tokens plus responsive rules in `src/styles`.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and create a production build
- `npm run lint` — run ESLint
- `npm test` — run the Vitest suite once
- `npm run test:watch` — run tests in watch mode

## Main routes

The app uses hash routing so direct navigation works on GitHub Pages.

- `#/` — Home
- `#/collection` — Searchable and sortable collection
- `#/product/:id` — Product detail
- `#/cart` — Shopping bag
- `#/contact` — Contact details, demo form, and FAQ

## Shopping bag persistence

Shopping bag items are stored under `good-heart-cart` in the browser's localStorage. The stored data contains only product IDs and quantities; names, prices, and images always come from the central product catalog.

## Deployment

The Vite base path is configured for `Jikyu0/Page_Portfolio`. The included GitHub Actions workflow runs linting, tests, and the production build before publishing `dist` to GitHub Pages. Enable **GitHub Actions** as the Pages source in the repository settings, then run the workflow manually or push to `main`.

## Author

Juliana Mejia — [GitHub](https://github.com/Jikyu0)
