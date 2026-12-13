import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle', timeout: 60000 })
  assert.equal(await page.title(), 'Bangalore Iyengar Bakery — Fresh Baked Goods in Latur, Maharashtra')
  assert.equal(await page.locator('#gallery button').count(), 35, 'all supplied photos appear in the gallery')
  assert.equal(await page.locator('#bulk-orders').count(), 1, 'bulk enquiry section exists')
  assert.equal(await page.locator('#hero img[alt*="signboard"]').count(), 1, 'bakery signboard appears in hero')
  await page.locator('#gallery button').first().click()
  assert.equal(await page.getByRole('dialog').count(), 1, 'gallery opens a modal')
  await page.keyboard.press('Escape')
  assert.equal(await page.getByRole('dialog').count(), 0, 'Escape closes gallery modal')

  const popupPromise = page.waitForEvent('popup')
  await page.locator('#bulk-orders button[type="submit"]').click()
  const popup = await popupPromise
  await popup.waitForURL(/^https:\/\/wa\.me\//, { timeout: 10000 })
  assert.match(popup.url(), /^https:\/\/wa\.me\//, 'bulk form opens WhatsApp enquiry')
  await popup.close()
  assert.deepEqual(pageErrors, [], `browser page errors: ${pageErrors.join('; ')}`)
  console.log('Smoke tests passed: hero, gallery, modal keyboard close, bulk WhatsApp flow, no page errors.')
} finally {
  await browser.close()
}
