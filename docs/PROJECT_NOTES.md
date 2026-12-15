# Project notes

## Environment check (Phase 0)

- Node: v20.20.2 · npm: 10.8.2 (registry reachable)
- Workspace: `/home/user/bakery` (separate from the NEXORA reference repo)
- Note: `@react-three/drei` is required by the brief; the reference repo does not ship it — adding it pinned to a fiber-v9-compatible major.

## Phase log

- Phase 0 — Scaffold (this file): project directory, config, tokens, shell App, SEO placeholders.

- Phase 1 — Design system & layout shell: design tokens (@theme), component layer (buttons/cards/chips/kicker/grain/blobs), Navbar (sticky, mobile menu, WhatsApp CTA), Footer (business info + contact + hours + map), Preloader, ScrollProgress, Reveal (GSAP+ScrollTrigger), SectionHeader, HeroShell (full-screen; 3D placeholder pending), shared data/lib/types (business, whatsapp, cart types), index.html fonts.
  - Build: ✅ tsc + vite build (221→353 kB JS, gzip ~120 kB; CSS 30.6 kB)
  - Serve check: ✅ HTTP 200 for /, /favicon.svg, /manifest.webmanifest (preview server terminated)
  - Note: fonts load only in production (network); system fallbacks in offline preview.

- Phase 2 — 3D bakery scene: fully procedural (zero external models/textures) — wood counter (canvas-generated grain texture), shelves with mini products, bread loaves + scores, torus-arc croissants with tapered tips, tiered cake with drizzle+cherry + rotation, cookie stack with chips + sprinkles, star-shaped puffs, wedge cake slice with cherry, warm bakery lighting (hemisphere + directional shadows + point lights), dust sparkles, desktop post-processing (bloom + vignette).
  - Camera: desktop pointer-parallax with damping; touch: autonomous sway; reduced-motion: static frame (demand loop); pauses when tab hidden.
  - Performance: lazy chunk (~1.05MB → ~287KB gzip, separate from app bundle), dpr caps (mobile 1–1.5), postprocessing + sparkles off on mobile, software-renderer skip via WebGL probe (with ?3d=1 escape hatch).
  - Verified via headless Chromium (1440×900 + 390×844 + reduced-motion): scene mounts, no console errors, zero console/page errors.
  - Note: headless SwiftShader shots don't capture depth/motion; real-GPU experience will be smoother.

- Phase 3 — Products + cart + WhatsApp ordering: 8 sample products across 7 categories (whole wheat loaf, baguette, chocolate cake, chocolate chip cookies, butter croissant, star puff, cream tea biscuits, caramel sweet buns) — all `isSample: true`, `price: null` (unverified — never invented).
  - 3D-tilt product cards (fine pointers only, reduced-motion-safe), 8 AI-generated sample photos with SAMPLE PHOTO ribbon.
  - Category filter chips (All + 7 categories with counts).
  - Cart: React context + localStorage persistence (bi-bakery-cart-v1), add/remove/qty ±, local validation on load, drawer with backdrop + focus trap + Escape.
  - WhatsApp ordering: pre-filled message with bakery name + items + quantities + confirmation request (prices only when verified).
  - Verified end-to-end headless: filter → add → badge → drawer → qty → localStorage → wa.me href ✓, zero console errors.

- Phase 5 — Animation & polish: hero scroll parallax (GSAP ScrollTrigger, scrubbed), BackToTop button, reduced-motion handling across all components, grain/blob atmosphere.
  - Verified: parallax doesn't crash, back-to-top scrolls to 0, reveals render on scroll, zero errors.
- Phase 6 — SEO & PWA: JSON-LD LocalBusiness (real address/hours/phone/rating), OG + Twitter meta + sample OG image, sitemap/robots (domain = TODO), service worker (network-first nav + cache-first static), README/DEPLOYMENT docs, production checklist.
  - Verified: build clean; reduced-motion + lazy loading + skip link intact.

- Custom Cake Studio hero (since removed — see Phase 7) — the 3D hero table + showcase products (bread, croissants, cookies, shelves) replaced by a "Make Your Own Cake" studio: live 3D buildable cake (flavor / size / frosting / toppings toggles — cherry, strawberries, blueberries, chocolate drizzle, sprinkles — idle rotation, calm-mode static + direct color set) on a wooden pedestal, builder panel beside it, and a WhatsApp request link built from the exact spec. No prices, no real-order claims — the bakery confirms design, price & availability via WhatsApp. Hero text, nav ("Custom Cake"), README, and Section overflow fixed (decorative blobs clipped on mobile).
  - Verified at the time: build clean; studio test passes (15 chips, live 3D canvas, WhatsApp link with all spec fields, toppings toggle, mobile overflow false); reduced-motion shows static cake with correct colors; parallax/fullpage/mobile/lightbox all pass; zero page errors.

- Phase 7 — Maintenance hardening: removed the hidden Custom Cake Studio and all WebGL/three.js code (deps dropped), removed ~30 MB of duplicate root media (byte-identical copies of the gallery crops and review videos; `public/images/gallery/` is canonical), fixed navigation at tablet widths, accessibility fixes (inert cart drawer with focus restore, real section heading ids for `aria-labelledby`, WCAG AA small-text contrast, reference-counted scroll lock), test coverage (GitHub Pages base-path build check, cart ordering flow wired into `npm test`, axe-core WCAG scan, vitest unit tests), CI hardening (deploy gated on tests, concurrency, deduplicated push/PR runs), a build-stamped service-worker cache name, a corrected `og:image` size, and an honest gallery regeneration script (`scripts/process-gallery.sh` now reads `photos-raw/`, documents ImageMagick, and no longer claims untouched originals).
  - Verified: `tsc` + `vite build` clean, unit tests and base-path test pass locally; browser suites (smoke/cart/axe) run in CI.

- Phase 8 — Photo gallery removed: the 35 supplied bakery photos, the `GallerySection` carousel/lightbox, nav and footer gallery links, gallery CSS, `scripts/process-gallery.sh` and all gallery-related test assertions are gone (`public/images/gallery/` deleted, ~4.2 MB). The About section keeps the generated illustrative bakery image; menu product photos (`public/images/products/`) remain. Smoke test now asserts the gallery section stays removed; docs/checklists updated to say no bakery photos are currently published.
  - Verified: `tsc` + `vite build`, lint and format clean; browser suites updated and run in CI.
