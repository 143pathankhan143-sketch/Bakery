import { useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

/**
 * Subtle camera motion:
 * - desktop (fine pointer): follows the mouse with damping
 * - touch (coarse pointer): gentle autonomous sway
 * - calm (reduced motion / no pointer): returns a static camera pose
 */
export function CameraRig({ calm }: { calm: boolean }) {
  const lookAt = useMemo(() => new THREE.Vector3(0, 1.28, 0), [])

  useFrame((state, delta) => {
    if (calm) return
    const t = state.clock.elapsedTime
    const coarse =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches

    let targetX: number
    let targetY: number
    if (coarse) {
      targetX = Math.sin(t * 0.32) * 0.62
      targetY = 2.3 + Math.sin(t * 0.45) * 0.14
    } else {
      targetX = state.pointer.x * 1.0
      targetY = 2.3 + state.pointer.y * 0.32
    }

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 3, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 3, delta)
    state.camera.lookAt(lookAt)
  })

  return null
}
