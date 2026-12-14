import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, readFileSync, rmSync } from 'node:fs'

/**
 * Builds the site the way GitHub Pages deploy does (VITE_BASE_PATH=/Bakery/)
 * and asserts the output: assets prefixed with the project path, no raw
 * %BASE_URL% placeholders, and a build-stamped service-worker cache name.
 */
const outDir = 'dist-base-test'
rmSync(outDir, { recursive: true, force: true })

const buildExit = await new Promise((resolve) => {
  const child = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--outDir', outDir], {
    env: { ...process.env, VITE_BASE_PATH: '/Bakery/' },
    stdio: 'inherit',
  })
  child.on('error', () => resolve(1))
  child.on('exit', (code) => resolve(code ?? 1))
})
assert.equal(buildExit, 0, 'vite build with VITE_BASE_PATH=/Bakery/ must succeed')

const html = readFileSync(`${outDir}/index.html`, 'utf8')
assert.ok(!html.includes('%BASE_URL%'), '%BASE_URL% placeholder must be replaced in index.html')
assert.ok(html.includes('"/Bakery/assets/'), 'index.html assets must be prefixed with /Bakery/')

const sw = readFileSync(`${outDir}/sw.js`, 'utf8')
assert.match(sw, /shell-[0-9a-f]{10}/, 'service worker cache name must be build-stamped')
assert.ok(!sw.includes('shell-v3'), 'build must replace the dev cache marker')

assert.ok(existsSync(`${outDir}/manifest.webmanifest`), 'manifest must be copied into the build')

rmSync(outDir, { recursive: true, force: true })
console.log('Base-path build test passed: /Bakery/ prefix, no placeholders, stamped service worker.')
