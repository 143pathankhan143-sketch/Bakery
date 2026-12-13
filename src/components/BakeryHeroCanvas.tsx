import { lazy, Suspense, useEffect, useState } from 'react'
import { hasWebGL } from '../lib/gpu'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useIsMobile } from '../hooks/useIsMobile'
import type { CustomCakeSpec } from '../data/cakeStudio'

const Scene = lazy(() => import('../canvas/Scene'))

/**
 * Guarded, lazy 3D layer for the hero.
 * - Suspended: nothing rendered (CSS gradient underneath)
 * - No WebGL / software renderer: graceful classic-design fallback chip
 * - Reduced motion: static scene (frameloop="demand")
 * - Hidden tab: frameloop paused ("never")
 */
export default function BakeryHeroCanvas({ className = '', cake }: { className?: string; cake: CustomCakeSpec }) {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()
  const [webglOk, setWebglOk] = useState<boolean | null>(null)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    // ?3d=1 forces the 3D scene on (e.g. previews on software renderers / testing).
    const forced = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('3d') === '1'
    setWebglOk(forced || hasWebGL())
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  if (webglOk === null) {
    return <div className={className} aria-hidden="true" />
  }

  if (!webglOk) {
    return (
      <div className={className} aria-hidden="true">
        <div className="absolute inset-0 flex items-end justify-center pb-10">
          <span className="chip bg-cream/80 backdrop-blur text-chocolate text-xs">
            3D cake studio unavailable — classic design
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className={className} aria-hidden="true">
      <Suspense fallback={null}>
        <Scene reduceMotion={reducedMotion} isMobile={isMobile} paused={!tabVisible} cake={cake} />
      </Suspense>
    </div>
  )
}
