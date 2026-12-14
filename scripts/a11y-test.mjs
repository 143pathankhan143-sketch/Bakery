import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

/**
 * Runs axe-core against the built page with the WCAG 2.x A/AA rule tags and
 * fails on any violation, listing rule id, node count and targets.
 */
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#gallery [data-gallery-slide]').first().waitFor({ state: 'attached' })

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
