import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#gallery button').first().waitFor({ state: 'attached' })
  assert.match(await page.title(), /Bangalore Iyengar Bakery/)
  assert.equal(await page.locator('#gallery button').count(), 35, 'all supplied photos appear in the gallery')
  assert.equal(await page.locator('#bulk-orders form').count(), 1, 'bulk enquiry form exists')
  assert.equal(await page.locator('#hero img[alt*="signboard"]').count(), 0, 'removed hero signboard stays hidden')
  assert.equal(await page.locator('#custom-studio').count(), 0, 'custom cake studio stays hidden')
  assert.equal(await page.locator('[data-testid="scroll-video-backdrop"]').count(), 1, 'one fixed video layer is mounted for the whole site')
  assert.equal(await page.locator('[data-testid="site-background-video"]').count(), 1, 'one responsive video element is mounted')

  await page.locator('#gallery button').first().click()
  const galleryDialog = page.locator('#gallery [role="dialog"]')
  await galleryDialog.waitFor({ state: 'visible' })
  await page.keyboard.press('Escape')
  await galleryDialog.waitFor({ state: 'detached' })
  assert.equal(await page.locator('#bulk-orders button[type="submit"]').isEnabled(), true)
  assert.deepEqual(pageErrors, [], `browser page errors: ${pageErrors.join('; ')}`)
  console.log('Smoke tests passed: hero, 35 photos, lightbox Escape, bulk form, no page errors.')
} finally {
  await browser.close()
}
