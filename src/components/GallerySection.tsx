import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { lockScroll, unlockScroll } from '../lib/scrollLock'

const PHOTOS = Array.from({ length: 35 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0')
  return {
    src: `${import.meta.env.BASE_URL}images/gallery/cake-${number}.jpg`,
    title: `Custom celebration cake ${number}`,
  }
})

/** Swipeable, snap-to-slide gallery; photos open in the existing accessible lightbox. */
export default function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const railRef = useRef<HTMLDivElement>(null)

  const scrollToSlide = useCallback((index: number) => {
    const rail = railRef.current
    const slide = rail?.children.item(index) as HTMLElement | null
    if (!rail || !slide) return
    const railBounds = rail.getBoundingClientRect()
    const slideBounds = slide.getBoundingClientRect()
    const left = rail.scrollLeft + slideBounds.left - railBounds.left - (rail.clientWidth - slide.clientWidth) / 2
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    rail.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [])

  const handleRailScroll = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY
    Array.from(rail.children).forEach((slide, index) => {
      const bounds = slide.getBoundingClientRect()
      const distance = Math.abs(bounds.left + bounds.width / 2 - railCenter)
      if (distance < nearestDistance) {
        nearestIndex = index
        nearestDistance = distance
      }
    })
    setCurrentIndex((previous) => (previous === nearestIndex ? previous : nearestIndex))
  }, [])

  useEffect(() => {
    if (selected === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    lockScroll()
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      unlockScroll()
      triggerRef.current?.focus()
    }
  }, [selected])

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-soft-white" aria-labelledby="gallery-title">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            kicker="Bakery photo gallery"
            title="Made for your celebrations"
            titleId="gallery-title"
            subtitle="A selection of cake designs from the photos shared with us. Final designs, decoration and availability may vary—please confirm your requirements with the bakery."
          />
        </Reveal>

        <div
          className="gallery-carousel mt-12"
          role="region"
          aria-roledescription="carousel"
          aria-label="Bakery cake photos"
        >
          <div className="gallery-controls" role="group" aria-label="Gallery controls">
            <button
              type="button"
              className="gallery-arrow"
              aria-label="Previous photos"
              onClick={() => scrollToSlide(Math.max(0, currentIndex - 1))}
              aria-controls="gallery-rail"
              disabled={currentIndex === 0}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <p className="gallery-count" aria-live="polite">
              {currentIndex + 1} <span>/</span> {PHOTOS.length}
            </p>
            <button
              type="button"
              className="gallery-arrow"
              aria-label="Next photos"
              onClick={() => scrollToSlide(Math.min(PHOTOS.length - 1, currentIndex + 1))}
              aria-controls="gallery-rail"
              disabled={currentIndex === PHOTOS.length - 1}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <div
            id="gallery-rail"
            ref={railRef}
            className="gallery-rail"
            onScroll={handleRailScroll}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault()
                scrollToSlide(Math.min(PHOTOS.length - 1, currentIndex + 1))
              }
              if (event.key === 'ArrowLeft') {
                event.preventDefault()
                scrollToSlide(Math.max(0, currentIndex - 1))
              }
            }}
            tabIndex={0}
            role="group"
            aria-label="Swipe or use arrow keys to browse the photos"
          >
            {PHOTOS.map((photo, index) => (
              <Reveal key={photo.src} className="gallery-rail__item" delay={0.025 * (index % 3)} y={20}>
                <button
                  type="button"
                  data-gallery-slide
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget
                    setSelected(index)
                  }}
                  aria-label={`Open photo ${index + 1} of ${PHOTOS.length}: ${photo.title}`}
                  aria-current={currentIndex === index ? 'true' : undefined}
                  className="gallery-slide group relative block w-full overflow-hidden rounded-2xl border border-light-beige bg-light-beige shadow-warm"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <span className="absolute inset-x-2 bottom-2 rounded-xl bg-dark-chocolate/75 px-3 py-2 text-left text-sm font-semibold text-cream backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-3">
                    {photo.title}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="gallery-hint mt-4 text-center text-xs text-muted-brown" aria-hidden="true">
            Swipe or drag to browse · Select a photo to enlarge
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-muted-brown">
          Supplied photos are low-resolution; visible names, personal cake messages and old price stamps have been
          blurred in the website crops. Please confirm photo publication permission before launch.
        </p>
      </div>

      {selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PHOTOS[selected]?.title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-dark-chocolate/85 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <figure className="relative max-h-full w-full max-w-3xl">
            <img
              src={PHOTOS[selected]?.src}
              alt={PHOTOS[selected]?.title}
              className="mx-auto max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-warm"
            />
            <figcaption className="mt-3 text-center font-display text-lg text-cream">
              {PHOTOS[selected]?.title}
            </figcaption>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery"
              className="absolute -right-1 -top-1 grid h-11 w-11 place-items-center rounded-full bg-soft-white text-chocolate shadow-warm hover:bg-caramel sm:-right-4 sm:-top-4"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}
