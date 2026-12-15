import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
// Console "error" entries include external resource noise (e.g. font CDN hiccups),
// which must not fail the money-path test — only real page exceptions do.
page.on('console', (m) => {
  if (m.type() === 'error' && !m.text().includes('Failed to load resource')) errors.push(m.text().slice(0, 200))
})

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(3000)

const print = async () => {
  const menuTitle = await page.evaluate(() => document.querySelector('#menu h2')?.textContent)
  const cards = await page.evaluate(() => document.querySelectorAll('#menu article').length)
  const chips = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#menu [role="group"] button')).map((b) => b.textContent?.trim()),
  )
  console.log('menu title:', menuTitle)
  console.log('cards:', cards)
  console.log('filter chips:', chips.join(' | '))
}
await print()

// Filter to Bread
await page.click('#menu [role="group"] button:has-text("Fresh Bread")')
await page.waitForTimeout(500)
const breadCount = await page.evaluate(() => document.querySelectorAll('#menu article').length)
console.log('cards after Bread filter:', breadCount)
await page.click('#menu [role="group"] button:has-text("All")')
await page.waitForTimeout(400)

// Add two products to cart via first two cards' Add buttons
await page
  .locator('#menu article')
  .first()
  .getByRole('button', { name: /Add .* to cart/ })
  .click()
await page.waitForTimeout(300)
await page
  .locator('#menu article')
  .nth(2)
  .getByRole('button', { name: /Add .* to cart/ })
  .click()
await page.waitForTimeout(300)

const badge = await page.evaluate(
  () => document.querySelector('header button[aria-label^="Open cart"] span')?.textContent ?? 'NONE',
)
console.log('cart badge count:', badge)

// Open cart drawer
await page.click('header button[aria-label^="Open cart"]')
await page.waitForTimeout(500)
const drawerTitle = await page.evaluate(() => document.querySelector('aside[role="dialog"] h2')?.textContent)
console.log('drawer title:', drawerTitle)
const items = await page.evaluate(() => document.querySelectorAll('aside[role="dialog"] li').length)
console.log('items in drawer:', items)

// Quantity +1 on the first item
await page
  .locator('aside[role="dialog"] li')
  .first()
  .getByRole('button', { name: /Increase quantity/ })
  .click()
await page.waitForTimeout(300)
const qty = await page.evaluate(() => document.querySelector('aside[role="dialog"] li .tabular-nums')?.textContent)
console.log('qty after +1:', qty)

// Check the WhatsApp CTA href
const waHref = await page.evaluate(() => {
  const a = document.querySelector('aside[role="dialog"] a[href^="https://wa.me"]')
  return a ? a.getAttribute('href') : null
})
console.log(
  'wa.me href begins with https://wa.me/919511620292:',
  waHref?.startsWith('https://wa.me/919511620292?text='),
)
console.log('wa message preview:', decodeURIComponent((waHref?.split('?text=')[1] ?? '').slice(0, 200)))

// persist in localStorage
const ls = await page.evaluate(() => localStorage.getItem('bi-bakery-cart-v1'))
console.log('localStorage saved:', ls)

// The money path: assert the critical invariants, not just print them.
assert.equal(badge, '2', 'cart badge shows both added items')
assert.equal(drawerTitle, 'Your Order', 'drawer header renders')
assert.equal(items, 2, 'both cart line items render')
assert.equal(qty, '2', 'quantity increment updates the line item')
assert.ok(waHref?.startsWith('https://wa.me/919511620292?text='), 'WhatsApp link targets the bakery number')
assert.ok(ls !== null && ls.length > 0, 'cart persists to localStorage')

assert.deepEqual(errors, [], `browser page errors: ${errors.join('; ')}`)
console.log('page errors: NONE')
console.log('CART TEST: PASS')
await browser.close()
