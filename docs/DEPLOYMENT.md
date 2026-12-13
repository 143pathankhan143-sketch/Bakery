# Deployment and launch checklist

## Build and test

```bash
npm ci
npm test
```

`npm test` builds the static site, starts a local preview server, and runs browser smoke checks. GitHub Actions runs the same command on pushes and pull requests. The production output is `dist/`.

## Before public launch

- [ ] Confirm business name, address, phone, hours and current Google rating with the owner.
- [ ] Replace sample product menu entries and add prices only after the bakery confirms them.
- [ ] Confirm publication permission for all supplied cake and signboard photos. Some cake images contain personal celebration messages; remove or blur those if the customer has not approved publication.
- [ ] Replace the placeholder production domain in `index.html` (canonical/social URLs), `public/sitemap.xml` and `public/robots.txt`. The correct domain was not provided, so these remain placeholders.
- [ ] Verify the bulk enquiry copy and WhatsApp number with the owner. The form is an enquiry only and does not imply confirmed availability, minimum quantity, discounts or prices.
- [ ] Deploy to the selected host and verify security headers, HTTPS, installability and offline behavior on the live domain.

## Hosting and security headers

The site builds as a static Vite app. Netlify can publish `dist/`; `public/_headers` provides baseline headers and is copied into the build output. Configure equivalent headers on other hosts (for example, Vercel or GitHub Pages do not use Netlify's `_headers` file as-is).

The configured Content Security Policy permits inline scripts/styles because the page includes JSON-LD and React inline styles, and allows Google Fonts. Before launch, test the policy in the browser console on the deployed site; tighten it (prefer a nonce/hash policy for inline script content) if the host/build setup supports that safely. Confirm `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, framing restrictions and HTTPS are present in actual response headers.

## Service worker / PWA

`public/sw.js` caches the app shell and same-origin assets. It deletes only old caches prefixed `bi-bakery-`. Test first install, offline navigation and upgrade behavior on the chosen host. Service workers require HTTPS except on localhost.
