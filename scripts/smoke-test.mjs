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
  const desktopVideoRequests = []
  page.on('request', (request) => { if (request.url().endsWith('.mp4')) desktopVideoRequests.push(request.url()) })
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#gallery button').first().waitFor({ state: 'attached' })
  assert.match(await page.title(), /Bangalore Iyengar Bakery/)
  assert.equal(await page.locator('#gallery button').count(), 35, 'all supplied photos appear in the gallery')
  assert.equal(await page.locator('#bulk-orders form').count(), 1, 'bulk enquiry form exists')
  assert.equal(await page.locator('#hero img[alt*="signboard"]').count(), 0, 'removed hero signboard stays hidden')
  assert.equal(await page.locator('#custom-studio').count(), 0, 'custom cake studio stays hidden')
  assert.equal(await page.locator('[data-testid="scroll-video-backdrop"]').count(), 1, 'fixed video backdrop is mounted once for the whole site')
  const backgroundVideo = page.locator('[data-testid="site-background-video"]')
  await page.waitForFunction(() => {
    const video = document.querySelector('[data-testid="site-background-video"]')
    return video?.currentSrc.includes('bakery-desktop-1.mp4')
  })
  assert.equal(await backgroundVideo.getAttribute('autoplay'), '')
  assert.equal(await backgroundVideo.getAttribute('muted'), '')
  assert.equal(await backgroundVideo.getAttribute('loop'), '')
  assert.equal(await backgroundVideo.getAttribute('playsinline'), '')
  assert.equal(await backgroundVideo.getAttribute('preload'), 'metadata')
  assert.equal(await backgroundVideo.evaluate((video) => getComputedStyle(video).objectFit), 'cover')
  assert.equal(await page.locator('[data-testid="scroll-video-backdrop"]').evaluate((node) => getComputedStyle(node).position), 'fixed')
  assert.equal(await page.locator('[data-testid="scroll-video-backdrop"]').evaluate((node) => getComputedStyle(node).pointerEvents), 'none')

  for (const width of [768, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.waitForFunction(() => document.querySelector('[data-testid="site-background-video"]')?.currentSrc.includes('bakery-desktop-1.mp4'))
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `no horizontal overflow at ${width}px`)
    assert.match(await backgroundVideo.evaluate((video) => video.currentSrc), /bakery-desktop-1\.mp4$/, `desktop source remains selected at ${width}px`)
  }
  await page.waitForFunction(() => {
    const video = document.querySelector('[data-testid="site-background-video"]')
    return video?.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0
  }, null, { timeout: 10000 })
  const playbackBeforeScroll = await backgroundVideo.evaluate((video) => ({ time: video.currentTime, paused: video.paused }))
  await page.evaluate(() => window.scrollTo(0, Math.min(600, document.documentElement.scrollHeight)))
  await page.waitForTimeout(800)
  const playbackAfterScroll = await backgroundVideo.evaluate((video) => ({ time: video.currentTime, paused: video.paused }))
  if (!playbackBeforeScroll.paused && !playbackAfterScroll.paused) {
    assert.ok(playbackAfterScroll.time > playbackBeforeScroll.time || playbackAfterScroll.time < playbackBeforeScroll.time, 'playing video advances or loops while scrolling')
  }
  assert.deepEqual([...new Set(desktopVideoRequests.map((url) => new URL(url).pathname))], ['/videos/bakery-desktop-1.mp4'], 'desktop fetches only the desktop source')

  const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } })
  const mobileVideoRequests = []
  mobilePage.on('request', (request) => { if (request.url().endsWith('.mp4')) mobileVideoRequests.push(request.url()) })
  await mobilePage.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  const mobileVideo = mobilePage.locator('[data-testid="site-background-video"]')
  await mobilePage.waitForFunction(() => document.querySelector('[data-testid="site-background-video"]')?.currentSrc.includes('bakery-mobile.mp4'))
  for (const width of [375, 430]) {
    await mobilePage.setViewportSize({ width, height: 844 })
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `no horizontal overflow at ${width}px`)
    assert.match(await mobileVideo.evaluate((video) => video.currentSrc), /bakery-mobile\.mp4$/, `portrait source remains selected at ${width}px`)
  }
  assert.equal(mobileVideoRequests.length, 1, 'only the portrait video is requested on mobile')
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
