# Bangalore Iyengar Bakery

A responsive React website for Bangalore Iyengar Bakery in Latur, Maharashtra. The site includes a menu/cart, WhatsApp ordering, a gallery of supplied bakery photos, and a bulk-order enquiry form. The custom-cake studio is currently hidden from the site.

## Stack

- Vite + React + TypeScript
- Tailwind CSS 4
- Three.js / React Three Fiber for the optional cake preview
- GSAP and Lucide icons

## Start and build

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Tests

```bash
npx playwright install chromium  # first time, if Chromium is not installed
npm test                         # production build + browser smoke tests
```

The test runner starts and stops the Vite preview server automatically. The automated smoke test asserts the hero/signboard, all 35 gallery images, lightbox Escape behavior, bulk WhatsApp enquiry flow, and absence of page errors. Additional diagnostic scripts in `scripts/` can be run against a local preview for rendering and interaction checks.

## Project structure

- `src/components/` — page sections and reusable UI
- `src/canvas/` — optional 3D cake preview
- `src/data/` — business information and clearly identified sample menu data
- `src/hooks/` — cart and motion hooks
- `src/lib/` — WhatsApp and formatting helpers
- `public/images/gallery/` — optimized crops of the 35 supplied cake photos
- `public/images/products/` — sample menu photos

## Business details and launch checks

Verified business information is centralized in `src/data/business.ts`. Sample menu items have no confirmed prices. Before launch, the owner should confirm business details, menu/prices, photo publication permissions, and hosting configuration. The current GitHub Pages URL is documented in [Deployment](docs/DEPLOYMENT.md); update metadata if a custom domain is chosen.

The supplied cake photos are used in the gallery, and one supplied signboard photo appears in the hero. Please confirm permission to publish photos that may show personal celebration messages. Bulk order enquiries are not confirmed orders; the bakery confirms pricing, availability, and lead time directly.
