import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)) })
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)))

await page.goto('http://localhost:4173/?3d=1', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(7000)

const checks = {}
checks.h1 = await page.locator('h1').textContent()
checks.canvas = await page.evaluate(() => !!document.querySelector('#custom-studio canvas'))
checks.chips = await page.locator('#custom-studio .studio-chip').count()
checks.sizeChips = await page.locator('#custom-studio .studio-chip').allInnerTexts()

// click flavor "Carrot Spice" + size 10" + frosting "Caramel Drizzle"
await page.getByRole('button', { name: 'Carrot Spice' }).click()
await page.getByRole('button', { name: '10"' }).click()
await page.getByRole('button', { name: 'Caramel Drizzle' }).click()
// toggle toppings: add Strawberries + Sprinkles, add message
await page.getByRole('button', { name: 'Strawberries' }).click()
await page.getByRole('button', { name: 'Sprinkles' }).click()
await page.locator('#cake-message').fill('Happy Birthday')

checks.whatsapp = await page.locator('#custom-studio a.btn-accent').getAttribute('href')

// screenshot full studio
await page.screenshot({ path: '/tmp/shot-studio-desktop.png' })

// click cherry chip (untoggle -> removes cherry) & screenshot cake
await page.getByRole('button', { name: 'Cherry' }).click()
const pressed = await page.locator('#custom-studio .studio-chip[aria-pressed="true"]').count()
checks.pressedCount = pressed

// mobile viewport check
await page.setViewportSize({ width: 390, height: 844 })
await page.waitForTimeout(1500)
await page.screenshot({ path: '/tmp/shot-studio-mobile.png' })
const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2)
checks.mobileOverflow = mobileOverflow

console.log(JSON.stringify(checks, null, 2))
console.log('page errors:', errors.length ? errors.slice(0, 6) : 'NONE')
await browser.close()
