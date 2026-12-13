import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#gallery [data-gallery-slide]').first().waitFor({ state: 'attached' })
  assert.match(await page.title(), /Bangalore Iyengar Bakery/)
  assert.equal(await page.locator('#gallery [data-gallery-slide]').count(), 35, 'all supplied photos appear in the carousel')
  assert.equal(await page.locator('#gallery [aria-label="Next photos"]').count(), 1, 'next-photo control is available')
  assert.equal(await page.locator('#bulk-orders form').count(), 1, 'bulk enquiry form exists')
  assert.equal(await page.locator('#hero img[alt*="signboard"]').count(), 0, 'removed hero signboard stays hidden')
  assert.equal(await page.locator('#custom-studio').count(), 0, 'custom cake studio stays hidden')
  assert.equal(await page.locator('[data-testid="scroll-video-backdrop"]').count(), 1, 'one fixed video layer is mounted for the whole site')
  const backgroundVideo = page.locator('[data-testid="site-background-video"]')
  assert.equal(await backgroundVideo.count(), 1, 'one responsive video element is mounted')
  assert.match(await backgroundVideo.getAttribute('src'), /bakery-desktop-1\.mp4$/, 'desktop source is selected at 1280px')
  assert.equal(await backgroundVideo.evaluate((video) => video.autoplay && video.muted && video.loop && video.playsInline), true, 'background playback is muted, inline, autoplaying and looping')
  for (const width of [768, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    assert.match(await backgroundVideo.getAttribute('src'), /bakery-desktop-1\.mp4$/, `desktop source remains selected at ${width}px`)
  }
  const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } })
  await mobilePage.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  const mobileVideo = mobilePage.locator('[data-testid="site-background-video"]')
  assert.equal(await mobileVideo.count(), 1, 'mobile also uses one video element')
  assert.match(await mobileVideo.getAttribute('src'), /bakery-mobile\.mp4$/, 'dedicated portrait video is selected at 375px')
  for (const width of [375, 430]) {
    await mobilePage.setViewportSize({ width, height: 844 })
    assert.match(await mobileVideo.getAttribute('src'), /bakery-mobile\.mp4$/, `portrait source remains selected at ${width}px`)
  }
  await mobilePage.setViewportSize({ width: 768, height: 900 })
  await mobilePage.waitForFunction(() => document.querySelector('[data-testid="site-background-video"]')?.getAttribute('src')?.includes('bakery-desktop-1.mp4'))
  await mobilePage.setViewportSize({ width: 430, height: 844 })
  await mobilePage.waitForFunction(() => document.querySelector('[data-testid="site-background-video"]')?.getAttribute('src')?.includes('bakery-mobile.mp4'))
  await mobilePage.close()

  await page.locator('#gallery [aria-label="Next photos"]').click()
  await page.waitForFunction(() => document.querySelector('.gallery-count')?.textContent?.trim().startsWith('2'))
  await page.locator('#gallery [aria-label="Previous photos"]').click()
  await page.waitForFunction(() => document.querySelector('.gallery-count')?.textContent?.trim().startsWith('1'))
  await page.locator('#gallery [data-gallery-slide]').first().click()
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
