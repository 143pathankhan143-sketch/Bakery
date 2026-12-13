import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
await page.goto('http://localhost:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(2500)
// scroll to mid-page to trigger parallax + reveals
await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }))
await page.waitForTimeout(800)
const hidden = await page.evaluate(() => {
  const reveals = [...document.querySelectorAll('#menu .reveal-test, #about article, #why-us article, #offers article')]
  return { count: document.querySelectorAll('#menu article, #why-us article, #offers article').length }
})
console.log('cards rendered on scroll:', JSON.stringify(hidden))
const ctaVisible = await page.evaluate(() => !!document.querySelector('button[aria-label="Back to top"]'))
console.log('back-to-top visible:', ctaVisible)
// click it
await page.click('button[aria-label="Back to top"]').catch(() => {})
await page.waitForTimeout(900)
const y = await page.evaluate(() => window.scrollY)
console.log('scrollY after back-to-top click:', y)
console.log('page errors:', errors.length ? errors : 'NONE')
await browser.close()
