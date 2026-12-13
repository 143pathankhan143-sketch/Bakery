import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/** Bottom-left scroll-to-top button. */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-[80] grid place-items-center w-12 h-12 rounded-full bg-chocolate text-cream shadow-warm hover:bg-bakery-orange hover:text-dark-chocolate transition-colors"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  )
}
