import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(2500)
await page.evaluate(() => window.scrollTo({ top: document.querySelector('#menu').offsetTop - 80, behavior: 'instant' }))
await page.waitForTimeout(2000)
await page.screenshot({ path: '/tmp/shot-menu.png' })
// add to cart + open drawer
await page.locator('#menu article').first().getByRole('button', { name: /Add/ }).click()
await page.locator('header button[aria-label^="Open cart"]').click()
await page.waitForTimeout(900)
await page.screenshot({ path: '/tmp/shot-drawer.png' })
// mobile menu check
await page.setViewportSize({ width: 390, height: 844 })
await page.reload({ waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(2000)
await page.screenshot({ path: '/tmp/shot-menu-mobile.png' })
await browser.close()
