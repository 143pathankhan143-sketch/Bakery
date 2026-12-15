import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/** Full-screen warm preloader. Fades out shortly after mount (never blocks longer than ~2.5s). */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.remove()
      return
    }
    const mark = el.querySelector('.preloader-mark')
    const timeout = window.setTimeout(() => el.remove(), 2600)
    const tl = gsap.timeline()
    tl.from(mark, { scale: 0.4, opacity: 0, duration: 0.55, ease: 'back.out(2)' }).to(el, {
      opacity: 0,
      duration: 0.45,
      delay: 0.85,
      ease: 'power2.in',
      onComplete: () => el.remove(),
    })
    return () => {
      window.clearTimeout(timeout)
      tl.kill()
    }
  }, [reduced])

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      aria-label="Loading Bangalore Iyengar Bakery"
      className="fixed inset-0 z-[100] bg-dark-chocolate flex flex-col items-center justify-center gap-6"
    >
      <div className="preloader-mark">
        <svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FFF4E3" />
          <rect x="6" y="6" width="52" height="52" rx="10" fill="none" stroke="#4B2618" strokeWidth="2.5" />
          <text
            x="32"
            y="31"
            fontFamily="Georgia, serif"
            fontSize="17"
            fontWeight="bold"
            fill="#4B2618"
            textAnchor="middle"
          >
            BI
          </text>
          <circle cx="32" cy="43" r="6" fill="#D99A45" />
          <rect x="11" y="40" width="42" height="2.5" fill="#C87539" />
        </svg>
      </div>
      <p className="text-cream/75 uppercase tracking-[0.35em] text-xs font-medium">Warming the oven</p>
      <div className="h-1 w-44 bg-cream/15 rounded-full overflow-hidden">
        <div className="h-full w-2/3 bg-caramel rounded-full animate-pulse" />
      </div>
    </div>
  )
}
