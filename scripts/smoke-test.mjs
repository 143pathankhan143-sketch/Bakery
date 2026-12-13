import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}),
  ...(process.env.PLAYWRIGHT_CHROMIUM_ARGS ? { args: JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS) } : {}),
})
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
  const backdrop = page.locator('[data-testid="scroll-video-backdrop"]')
  const backgroundVideo = page.locator('[data-testid="site-background-video"]')
  assert.equal(await backdrop.count(), 1, 'one fixed video layer is mounted for the entire site')
  assert.equal(await backgroundVideo.count(), 1, 'a single responsive video element is used')
  assert.match(await backgroundVideo.getAttribute('src'), /bakery-desktop-1\.mp4$/, 'desktop source is selected by default')
  for (const attribute of ['autoplay', 'muted', 'loop', 'playsinline']) {
    assert.notEqual(await backgroundVideo.getAttribute(attribute), null, `${attribute} is enabled`)
  }
  assert.equal(await backgroundVideo.getAttribute('preload'), 'metadata')
  assert.equal(await backgroundVideo.evaluate((video) => getComputedStyle(video).objectFit), 'cover')
  assert.equal(await backdrop.evaluate((node) => getComputedStyle(node).position), 'fixed')
  assert.equal(await backdrop.evaluate((node) => getComputedStyle(node).pointerEvents), 'none')

  for (const width of [768, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `no horizontal overflow at ${width}px`)
    assert.match(await backgroundVideo.getAttribute('src'), /bakery-desktop-1\.mp4$/, `desktop source remains selected at ${width}px`)
  }

  const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } })
  await mobilePage.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  const mobileVideo = mobilePage.locator('[data-testid="site-background-video"]')
  assert.equal(await mobileVideo.count(), 1, 'mobile also uses a single video element')
  assert.match(await mobileVideo.getAttribute('src'), /bakery-mobile\.mp4$/, 'dedicated portrait video is selected on mobile')
  for (const width of [375, 430]) {
    await mobilePage.setViewportSize({ width, height: 844 })
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `no horizontal overflow at ${width}px`)
    assert.match(await mobileVideo.getAttribute('src'), /bakery-mobile\.mp4$/, `mobile source remains selected at ${width}px`)
  }
  await mobilePage.close()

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
