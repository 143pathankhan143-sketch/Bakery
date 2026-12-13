import * as THREE from 'three'

/** Deterministic pseudo-random (stable across reloads). */
export function prand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amt * 255))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amt * 255))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amt * 255))
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
}

/** Procedural warm wood texture (no external assets). */
export function makeWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return new THREE.CanvasTexture()

  const base = '#8A5A33'
  const planks = 4
  const plankH = canvas.height / planks

  ctx.fillStyle = base
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  for (let p = 0; p < planks; p++) {
    const light = prand(p + 1)
    ctx.fillStyle = shade(base, 0.14 * (light - 0.5))
    ctx.fillRect(0, p * plankH, canvas.width, plankH)

    for (let i = 0; i < 16; i++) {
      const y = p * plankH + prand(p * 100 + i) * plankH
      const x1 = prand(p * 100 + i * 3) * canvas.width
      const x2 = x1 + prand(p * 100 + i * 7) * 240
      ctx.strokeStyle = `rgba(58, 32, 12, ${0.08 + prand(i + p * 3) * 0.1})`
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.moveTo(x1, y)
      ctx.quadraticCurveTo(x1 + 80, y + prand(i * 5) * 6 - 3, x2, y + prand(i * 9) * 5 - 2)
      ctx.stroke()
    }

    // seam between planks
    ctx.fillStyle = 'rgba(38, 20, 8, 0.5)'
    ctx.fillRect(0, p * plankH + plankH - 2, canvas.width, 3)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.repeat.set(1.6, 1.6)
  return texture
}
