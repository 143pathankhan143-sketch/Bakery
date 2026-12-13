import { chromium } from 'playwright'
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const page = await ctx.newPage()
await page.goto('http://localhost:4173/?3d=1', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(6000)
await page.screenshot({ path: '/tmp/shot-reduced.png' })
await browser.close()
