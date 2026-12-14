import { spawn } from 'node:child_process'

const port = 4173

const runScript = (file) =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, [`scripts/${file}`], { stdio: 'inherit' })
    child.on('error', () => resolve(1))
    child.on('exit', (code) => resolve(code ?? 1))
  })

let failed = false

// Production base-path check (GitHub Pages serves /Bakery/) — no server needed.
if ((await runScript('base-path-test.mjs')) !== 0) failed = true

const server = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
  { stdio: 'inherit' },
)
try {
  let ready = false
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) throw new Error(`Preview server exited with ${server.exitCode}`)
    try {
      const response = await fetch(`http://127.0.0.1:${port}`)
      if (response.ok) {
        ready = true
        break
      }
    } catch {
      /* wait for preview startup */
    }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  if (!ready) throw new Error('Preview server did not become ready within 20 seconds')

  // Smoke + cart (the ordering money path) + accessibility scans.
  for (const test of ['smoke-test.mjs', 'cart-test.mjs', 'a11y-test.mjs']) {
    if ((await runScript(test)) !== 0) failed = true
  }
} catch (error) {
  console.error(error)
  failed = true
} finally {
  if (server.exitCode === null && server.signalCode === null) {
    server.kill('SIGTERM')
    await new Promise((resolve) => {
      // Always resolve: if the server never emits 'exit' (e.g. spawn error), don't hang the suite.
      const killTimer = setTimeout(() => {
        server.kill('SIGKILL')
        resolve(undefined)
      }, 5000)
      server.once('exit', () => {
        clearTimeout(killTimer)
        resolve(undefined)
      })
    })
  }
}
if (failed) process.exitCode = 1
