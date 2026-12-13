import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const logs = []
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text().slice(0, 250)}`))
page.on('pageerror', (e) => logs.push(`[pageerror] ${String(e).slice(0, 250)}`))
await page.goto('http://localhost:4173/?3d=1', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(8000)
const info = await page.evaluate(() => {
  const canvas = document.querySelector('#hero canvas')
  if (!canvas) return { msg: 'no canvas!' }
  const r = canvas.getBoundingClientRect()
  const parent = canvas.parentElement?.getBoundingClientRect()
  const parentChain = []
  let el = canvas.parentElement
  while (el && parentChain.length < 6) {
    const rr = el.getBoundingClientRect()
    parentChain.push({ cls: el.className?.toString().slice(0, 60), w: Math.round(rr.width), h: Math.round(rr.height), vis: getComputedStyle(el).visibility, display: getComputedStyle(el).display, opacity: getComputedStyle(el).opacity })
    el = el.parentElement
  }
  return { canvasRect: { x: r.x, y: r.y, w: r.width, h: r.height }, parentRect: parent ? { w: parent.width, h: parent.height } : null, parentChain, canvasWidth: canvas.width, canvasHeight: canvas.height }
})
console.log(JSON.stringify(info, null, 2))
console.log('--- console (last 30) ---')
for (const l of logs.slice(-30)) console.log(l)
await page.screenshot({ path: '/tmp/shot-debug.png' })
await browser.close()
