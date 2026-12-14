import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 250)))
await page.goto('http://localhost:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(2500)

// capture top-level anchor list
const anchors = await page.evaluate(() =>
  [...document.querySelectorAll('header nav a[href^="#"], footer a[href^="#"]')].map((a) => a.getAttribute('href')),
)
const unique = [...new Set(anchors)]
const missing = []
for (const a of unique) {
  if (a === '#hero') continue
  const exists = await page.evaluate((href) => !!document.querySelector(href), a)
  if (!exists) missing.push(a)
}
console.log('anchors checked:', unique.join(', '))
console.log('missing targets:', missing.length ? missing.join(', ') : 'NONE')

for (const sel of ['#offers', '#why-us', '#reviews', '#gallery', '#location', '#contact']) {
  const exists = await page.evaluate((s) => !!document.querySelector(s), sel)
  console.log(`section ${sel}:`, exists ? 'OK' : 'MISSING')
}
console.log('page errors:', errors.length ? errors : 'NONE')

// scroll + screenshots of key sections
for (const [name, sel] of [
  ['offers', '#offers'],
  ['about', '#about'],
  ['reviews', '#reviews'],
  ['location', '#location'],
  ['contact', '#contact'],
]) {
  await page.evaluate(
    (s) => window.scrollTo({ top: document.querySelector(s).offsetTop - 90, behavior: 'instant' }),
    sel,
  )
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `/tmp/shot-${name}.png` })
}
// gallery lightbox
await page.evaluate(() =>
  window.scrollTo({ top: document.querySelector('#gallery').offsetTop - 90, behavior: 'instant' }),
)
await page.waitForTimeout(1200)
await page.locator('#gallery button').first().click()
await page.waitForTimeout(600)
await page.screenshot({ path: '/tmp/shot-lightbox.png' })
const dialogOpen = await page.evaluate(() => !!document.querySelector('[aria-modal="true"][role="dialog"]'))
console.log('lightbox opened:', dialogOpen)
await browser.close()
