import { spawn } from 'node:child_process'

const port = 4173
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' })
let passed = false
try {
  let ready = false
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) throw new Error(`Preview server exited with ${server.exitCode}`)
    try {
      const response = await fetch(`http://127.0.0.1:${port}`)
      if (response.ok) { ready = true; break }
    } catch { /* wait for preview startup */ }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  if (!ready) throw new Error('Preview server did not become ready within 20 seconds')
  const result = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['scripts/smoke-test.mjs'], { stdio: 'inherit' })
    child.on('error', reject)
    child.on('exit', (code) => resolve(code ?? 1))
  })
  passed = result === 0
} catch (error) {
  console.error(error)
} finally {
  server.kill('SIGTERM')
  await new Promise((resolve) => server.once('exit', resolve))
}
if (!passed) process.exitCode = 1
