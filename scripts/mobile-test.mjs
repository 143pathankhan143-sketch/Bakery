import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
})
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
await page.goto('http://localhost:4173/?3d=1', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(7000)
await page.screenshot({ path: '/tmp/shot-mobile.png' })
const canvas = await page.evaluate(() => !!document.querySelector('canvas'))
console.log('mobile canvas mounted:', canvas)
console.log('page errors:', errors.length ? errors : 'NONE')
await browser.close()
