# Deployment and launch checklist

## GitHub Pages (project site)

This repository is configured to publish at `https://143pathankhan143-sketch.github.io/Bakery/`.

- `.github/workflows/deploy-pages.yml` builds the project with Vite's base path set to `/Bakery/`, uploads `dist/`, and deploys when changes reach `main` (or when manually dispatched).
- In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions** if it is not already selected.
- Once the deployment workflow succeeds, open its **Deploy** job and follow the `page_url` link. The first publish can take a few minutes.

For local development, run `npm ci`, `npm run dev`, and `npm test`. `npm test` runs the normal root-path build and browser smoke checks; the deploy workflow builds with the Pages subpath.

## Before public launch

- [ ] Confirm business name, address, phone, hours and current Google rating with the owner.
- [ ] Replace sample menu items and add prices only when confirmed by the bakery.
- [ ] Confirm permission to publish the supplied cake/signboard photos. Public gallery versions blur names, personal cake messages and visible old price labels, but permission still needs owner confirmation.
- [ ] If the owner supplies a custom domain, update canonical/social URLs, `public/sitemap.xml`, and `public/robots.txt` accordingly.
- [ ] Verify the bulk enquiry copy and WhatsApp number with the owner. The form is an enquiry only; it makes no promise about minimum quantity, discounts, availability or prices.
- [ ] After deployment, test HTTPS, image loading, PWA install and offline behavior.

## Hosting notes

`public/_headers` is Netlify-specific; GitHub Pages does not apply that file as response headers. Review the response headers available on the chosen host. The Content Security Policy in `_headers` allows inline styles/scripts for the existing JSON-LD and React inline styles; it should be tested and tightened where the host/build setup allows.

## Service worker / PWA

`public/sw.js` caches the app shell and same-origin assets and only cleans up old caches prefixed `bi-bakery-`. Test first install, offline navigation, and upgrade behavior on the published site. Service workers require HTTPS except on localhost.
