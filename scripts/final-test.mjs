import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 200))
})
await page.goto('http://localhost:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(3000)

const sw = await page.evaluate(async () => {
  if (!('serviceWorker' in navigator)) return 'unsupported'
  const regs = await navigator.serviceWorker.getRegistrations()
  return regs.length > 0 ? 'registered' : 'not-yet'
})
console.log('service worker:', sw)

const headings = await page.evaluate(() =>
  [...document.querySelectorAll('h1, h2')].map((h) => h.textContent?.trim()).filter(Boolean),
)
console.log('headings:', JSON.stringify(headings))

const seo = await page.evaluate(() => ({
  title: document.title,
  ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
  ldJson: !!document.querySelector('script[type="application/ld+json"]'),
  manifest: !!document.querySelector('link[rel="manifest"]'),
}))
console.log('seo:', JSON.stringify(seo))

const og = await page.evaluate(async () => {
  const res = await fetch('/images/og-image.jpg')
  return res.ok ? 'og-image loads (HTTP ' + res.status + ')' : 'og image HTTP ' + res.status
})
console.log('og image:', og)

await page.evaluate(() =>
  window.scrollTo({ top: document.querySelector('#contact')?.offsetTop ?? 0, behavior: 'instant' }),
)
await page.waitForTimeout(1500)
await page.screenshot({ path: '/tmp/shot-final.png' })

console.log('page errors:', errors.length ? errors : 'NONE')
await browser.close()
