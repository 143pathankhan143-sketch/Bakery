import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

/**
 * Runs axe-core against the built page with the WCAG 2.x A/AA rule tags and
 * fails on any violation, listing rule id, node count and targets.
 */
const browser = await chromium.launch({ headless: true })
try {
  // axe-core/playwright requires a page from an explicit context (browser.newPage()
  // uses an implicit one and makes analyze() throw). reducedMotion makes Reveal
  // render at final opacity so axe doesn't sample mid-fade contrast artifacts.
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#gallery [data-gallery-slide]').first().waitFor({ state: 'attached' })
  await page.waitForTimeout(500)

  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()

  const details = violations
    .map(
      (v) =>
        `${v.id} (${v.nodes.length} node${v.nodes.length === 1 ? '' : 's'}): ${v.nodes
          .slice(0, 3)
          .map((n) => n.target.join(' '))
          .join(' | ')}`,
    )
    .join('\n')
  assert.deepEqual(
    violations.map((v) => v.id),
    [],
    `axe found WCAG A/AA violations:\n${details}`,
  )
  console.log('Accessibility test passed: no WCAG 2 A/AA violations.')
} finally {
  await browser.close()
}
