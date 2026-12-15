# Security and launch review

**Review date:** 2026-12-13
**Scope:** Static review of this repository and local `npm audit`; no production host or live deployment was tested.

## Current status

- Production dependency audit: **0 vulnerabilities** (`npm audit --omit=dev`).
- Full dependency audit after updating Playwright: **0 vulnerabilities** at review time.
- A Netlify-style `public/_headers` file now provides baseline response headers and a CSP. This does not prove that a deployed host serves them; verify actual response headers after deployment.
- `public/sw.js` now limits cache deletion to the `bi-bakery-` namespace and awaits cache writes.
- The site is static and has no backend, authentication, payment processing, or file uploads.

## Remaining launch risks / actions

1. **Confirm photo publication permission.** The supplied cake images included personal messages and old price stamps. Visible text has been blurred in the current working-tree JPG copies and optimized gallery crops. The repository is public, and earlier Git revisions may still contain the unredacted original uploads; removal from the current checkout does not erase public Git history. Confirm photo publication permission before launch. *(Update: the 35 gallery photos have since been removed from the repository and the site entirely; this item now applies only to any photos added in the future.)*
2. **Verify live security headers and CSP.** `public/_headers` is intended for Netlify. Other hosts require equivalent configuration. Test the deployed policy against JSON-LD, inline React styles, Google Fonts, WebGL and service-worker behavior. Tighten inline-script allowances where practical.
3. **Review the published URL.** Canonical/social metadata, `public/sitemap.xml` and `public/robots.txt` now target the repository's GitHub Pages URL. Update them if a custom domain is adopted.
4. **Review business data and pricing.** Confirm phone, address, hours, ratings, menu, and any prices with the owner before launch. No production order or availability is guaranteed by this website.
5. **Test PWA behavior on the chosen host.** Validate service-worker install, offline fallback, cache update, and upgrade behavior over HTTPS.

## Validation performed

- `npm audit` and `npm audit --omit=dev` reported zero known vulnerabilities after updating Playwright.
- Automated build/browser checks are available through `npm test`; run them locally and in CI before merging or deploying.
- No live host headers, external business listings, or photo permissions were independently verified.
