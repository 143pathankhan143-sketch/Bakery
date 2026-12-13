import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const PHOTOS = Array.from({ length: 35 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0')
  return { src: `${import.meta.env.BASE_URL}images/gallery/cake-${number}.jpg`, title: `Custom celebration cake ${number}` }
})

/** Gallery of bakery cake photos supplied with the project; thumbnails are center-cropped. */
export default function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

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
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      triggerRef.current?.focus()
    }
  }, [selected])

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-soft-white/85 backdrop-blur-[2px]" aria-labelledby="gallery-title">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            kicker="Bakery photo gallery"
            title="Made for your celebrations"
            subtitle="A selection of cake designs from the photos shared with us. Final designs, decoration and availability may vary—please confirm your requirements with the bakery."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.src} delay={0.04 * (index % 4)} y={24}>
              <button
                type="button"
                onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(index) }}
                aria-label={`Open photo: ${photo.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-light-beige bg-light-beige"
              >
                <img src={photo.src} alt={photo.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-2 bottom-2 rounded-xl bg-dark-chocolate/75 px-3 py-2 text-left text-sm font-semibold text-cream backdrop-blur-sm">{photo.title}</span>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-brown">Supplied photos are low-resolution; visible names, personal cake messages and old price stamps have been blurred in the website crops. Please confirm photo publication permission before launch.</p>
      </div>

      {selected !== null && (
        <div role="dialog" aria-modal="true" aria-label={PHOTOS[selected]?.title} className="fixed inset-0 z-[95] flex items-center justify-center bg-dark-chocolate/85 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
          <figure className="relative max-h-full w-full max-w-3xl">
            <img src={PHOTOS[selected]?.src} alt={PHOTOS[selected]?.title} className="mx-auto max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-warm" />
            <figcaption className="mt-3 text-center font-display text-lg text-cream">{PHOTOS[selected]?.title}</figcaption>
            <button ref={closeRef} type="button" onClick={() => setSelected(null)} aria-label="Close gallery" className="absolute -right-1 -top-1 grid h-11 w-11 place-items-center rounded-full bg-soft-white text-chocolate shadow-warm hover:bg-caramel sm:-right-4 sm:-top-4"><X size={20} aria-hidden="true" /></button>
          </figure>
        </div>
      )}
    </section>
  )
}
