import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Subtle parallax: hero text drifts up slightly and fades as the user
 * scrolls away. Skipped under reduced-motion.
 */
export function HeroParallax() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-text-col', {
        y: -90,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom 30%',
          scrub: true,
        },
      })
    })
    return () => ctx.revert()
  }, [reduced])

  return null
}
