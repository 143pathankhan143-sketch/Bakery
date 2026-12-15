# Bangalore Iyengar Bakery

A responsive React website for Bangalore Iyengar Bakery in Latur, Maharashtra. The site includes a menu/cart, WhatsApp ordering, a gallery of supplied bakery photos, and a bulk-order enquiry form.

## Stack

- Vite + React + TypeScript
- Tailwind CSS 4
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
npm test                         # build + unit tests + browser tests
npm run test:unit                # unit tests only (no browser needed)
```

`npm test` runs the production build, vitest unit tests (`src/**/*.test.ts`), then the e2e runner. The runner first verifies the GitHub Pages build (`VITE_BASE_PATH=/Bakery/`), starts the Vite preview server, and runs three browser suites: the smoke test (hero, all 35 gallery images, lightbox Escape behavior, bulk enquiry form, absence of page errors), the cart/ordering flow (filter → add → drawer → quantity → WhatsApp link → localStorage persistence), and an axe-core scan failing on any WCAG 2 A/AA violation. Additional diagnostic scripts in `scripts/` can be run against a local preview for rendering and interaction checks.

## Project structure

- `src/components/` — page sections and reusable UI
- `src/data/` — business information and clearly identified sample menu data
- `src/hooks/` — cart and motion hooks
- `src/lib/` — WhatsApp and formatting helpers
- `public/images/gallery/` — optimized crops of the 35 supplied cake photos
- `public/images/products/` — sample menu photos

## Regenerating the gallery

`scripts/process-gallery.sh` rebuilds `public/images/gallery/` from raw photos placed in `photos-raw/` (ignored by git — raw files are never modified). It requires ImageMagick (`convert`) and re-applies the blur redactions, so only run it when the raw set changes.

## Business details and launch checks

Verified business information is centralized in `src/data/business.ts`. Sample menu items have no confirmed prices. Before launch, the owner should confirm business details, menu/prices, photo publication permissions, and hosting configuration. The current GitHub Pages URL is documented in [Deployment](docs/DEPLOYMENT.md); update metadata if a custom domain is chosen.

The supplied cake photos are used in the gallery. Please confirm permission to publish photos that may show personal celebration messages. Bulk order enquiries are not confirmed orders; the bakery confirms pricing, availability, and lead time directly.
