import { useEffect, useRef, useState } from 'react'
import { ShoppingBag, Check, MessageCircle } from 'lucide-react'
import type { Product } from '../types'
import { CATEGORY_LABELS } from '../data/products'
import { formatINR } from '../lib/format'
import { useCart } from '../hooks/useCart'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ProductCardProps {
  product: Product
}

/** Product card with a subtle 3D tilt (fine pointers only, reduced-motion aware). */
export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const ref = useRef<HTMLDivElement>(null)
  const [added, setAdded] = useState(false)
  const reduced = usePrefersReducedMotion()
  const timerRef = useRef<number | undefined>(undefined)

  const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !finePointer) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg) translateY(-4px)`
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
  }

  const handleAdd = () => {
    addItem(product.id)
    setAdded(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setAdded(false), 1300)
  }

  return (
    <article
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="card-warm group flex flex-col overflow-hidden h-full will-change-transform"
      style={{
        transition: 'transform 0.45s cubic-bezier(0.2, 0.6, 0.2, 1), box-shadow 0.45s ease, border-color 0.3s ease',
      }}
    >
      {/* image */}
      <div className="relative h-48 overflow-hidden bg-light-beige">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-dark-chocolate/85 backdrop-blur-sm px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-cream">
          Sample photo
        </span>
      </div>

      {/* body */}
      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
          <span className="inline-block w-4 h-[2px] rounded-full bg-caramel" aria-hidden="true" />
          {CATEGORY_LABELS[product.category]}
        </div>
        <h3 className="display mt-2 text-xl leading-snug text-chocolate">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-brown flex-1">{product.description}</p>

        <div className="mt-4 flex items-center justify-between gap-3">
          {product.price !== null ? (
            <span className="text-lg font-semibold text-chocolate">{formatINR(product.price)}</span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-muted-brown">
              <MessageCircle size={14} aria-hidden="true" />
              Price on WhatsApp
            </span>
          )}
          <button
            type="button"
            onClick={handleAdd}
            className={`btn ${added ? 'btn-accent' : 'btn-primary'} !px-4 !py-2 text-sm`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <Check size={16} aria-hidden="true" /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={16} aria-hidden="true" /> Add
              </>
            )}
          </button>
        </div>

        <p className="mt-3 text-[0.68rem] leading-relaxed text-muted-brown">
          Sample data — not a real price. Order on WhatsApp to confirm availability.
        </p>
      </div>
    </article>
  )
}
