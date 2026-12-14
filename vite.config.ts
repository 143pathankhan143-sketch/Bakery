import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Stamp dist/sw.js with a hash of the built output so every deploy uses a new
 * service-worker cache name. Without this, the static shell cache name never
 * changes and stale hashed assets from previous deploys accumulate forever.
 */
function serviceWorkerCacheVersion(): Plugin {
  let outDir = 'dist'
  return {
    name: 'service-worker-cache-version',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const swPath = join(outDir, 'sw.js')
      if (!existsSync(swPath)) return
      const assetsDir = join(outDir, 'assets')
      const assets = existsSync(assetsDir) ? readdirSync(assetsDir).sort() : []
      const indexHtml = readFileSync(join(outDir, 'index.html'), 'utf8')
      const digest = createHash('sha256').update(indexHtml).update(assets.join(',')).digest('hex').slice(0, 10)
      const sw = readFileSync(swPath, 'utf8')
      if (!sw.includes('shell-v3')) return
      writeFileSync(swPath, sw.replace('shell-v3', `shell-${digest}`))
    },
  }
}

export default defineConfig({
  // Supports the GitHub Pages project URL (/Bakery/) as well as root-hosted previews.
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), serviceWorkerCacheVersion()],
  server: {
    // Dev server must be reachable from proxied preview hosts (0.0.0.0 bind)
    // and must not 403 unknown Host headers in sandboxed previews.
    host: true,
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 600,
  },
})
