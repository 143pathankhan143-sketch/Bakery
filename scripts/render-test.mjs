import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 300))
})
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)))
await page.goto('http://localhost:4173/?3d=1', { waitUntil: 'load', timeout: 60000 })
// wait for preloader to fade + scene to mount
await page.waitForTimeout(7000)
await page.screenshot({ path: '/tmp/shot-hero.png' })
// check scene exists
const canvas = await page.evaluate(() => !!document.querySelector('#hero canvas'))
console.log('canvas mounted:', canvas)
console.log('console/page errors:', errors.length ? errors.slice(0, 8) : 'NONE')
await browser.close()
