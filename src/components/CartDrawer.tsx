import { useEffect, useRef } from 'react'
import { ShoppingBag, Plus, Minus, Trash2, X, MessageCircle, Clock } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { formatINR } from '../lib/format'
import { lockScroll, unlockScroll } from '../lib/scrollLock'
import { BUSINESS } from '../data/business'

export default function CartDrawer() {
  const { details, count, total, totalKnown, orderLink, open, setOpen, setQty, removeItem, clear } = useCart()
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  // lock scroll while open; Escape closes; focus the close button; restore focus on close
  useEffect(() => {
    if (!open) return
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        // basic focus trap within drawer
        const focusable = document.querySelectorAll<HTMLElement>('[role="dialog"] button, [role="dialog"] a[href]')
        const list = Array.from(focusable)
        if (list.length === 0) return
        const first = list[0]!
        const last = list[list.length - 1]!
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    lockScroll()
    window.setTimeout(() => closeRef.current?.focus(), 120)
    return () => {
      document.removeEventListener('keydown', onKey)
      unlockScroll()
      // Return focus to the element that opened the drawer (e.g. the navbar cart button).
      const trigger = triggerRef.current
      if (trigger && document.contains(trigger)) trigger.focus()
    }
  }, [open, setOpen])

  return (
    <div aria-hidden={!open} inert={!open} className={`fixed inset-0 z-[90] ${open ? '' : 'pointer-events-none'}`}>
      {/* backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => setOpen(false)}
        tabIndex={open ? 0 : -1}
        className={`absolute inset-0 bg-dark-chocolate/55 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-soft-white shadow-2xl border-l border-light-beige flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.2,0.6,0.2,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between gap-4 border-b border-light-beige px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} aria-hidden="true" />
            <h2 className="display text-xl">Your Order</h2>
            {count > 0 && (
              <span className="rounded-full bg-caramel px-2.5 py-0.5 text-xs font-bold text-dark-chocolate">
                {count}
              </span>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="grid place-items-center w-10 h-10 rounded-full border border-light-beige text-chocolate hover:bg-light-beige transition-colors"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        {/* items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {details.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="grid place-items-center w-20 h-20 rounded-full border-2 border-dashed border-light-beige text-muted-brown">
                <ShoppingBag size={34} aria-hidden="true" />
              </div>
              <p className="font-display text-xl">Your order is empty</p>
              <p className="text-sm text-muted-brown max-w-[16rem] leading-relaxed">
                Add a loaf, a cake or a puff from the menu — everything is confirmed on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  window.location.hash = '#menu'
                }}
                className="btn btn-outline !py-2.5 text-sm"
              >
                Browse the menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-light-beige">
              {details.map(({ product, qty }) => (
                <li key={product.id} className="py-4 flex gap-3.5">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-16 rounded-xl object-cover bg-light-beige shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-chocolate leading-snug">{product.name}</p>
                    <p className="mt-0.5 text-xs text-muted-brown">
                      {product.price !== null ? formatINR(product.price) : 'Price on WhatsApp'} · Sample item
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-light-beige bg-white">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="grid place-items-center w-9 h-9 text-chocolate hover:text-bakery-orange"
                        >
                          <Minus size={15} aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-8 text-center text-sm font-bold tabular-nums"
                          aria-label={`${qty} in cart`}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="grid place-items-center w-9 h-9 text-chocolate hover:text-bakery-orange"
                        >
                          <Plus size={15} aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="grid place-items-center w-9 h-9 rounded-full text-muted-brown hover:bg-light-beige hover:text-chocolate transition-colors"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* footer */}
        {details.length > 0 && (
          <div className="border-t border-light-beige px-6 py-5">
            <div className="flex items-center justify-between text-sm text-muted-brown">
              <span>Total</span>
              {totalKnown && total !== null ? (
                <span className="display text-2xl text-chocolate">{formatINR(total)}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => orderLink && window.open(orderLink, '_blank', 'noopener')}
                  className="inline-flex items-center gap-1.5 font-semibold text-bakery-orange-ink hover:underline"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Price on WhatsApp
                </button>
              )}
            </div>
            {!totalKnown && (
              <p className="mt-1.5 text-[0.74rem] text-muted-brown leading-relaxed">
                Prices aren't published yet — your order's total will be confirmed by the bakery on WhatsApp.
              </p>
            )}
            <div className="mt-4 flex flex-col gap-2.5">
              {orderLink && (
                <a href={orderLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full !py-3.5">
                  <MessageCircle size={18} aria-hidden="true" />
                  Order on WhatsApp
                </a>
              )}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs font-semibold text-muted-brown hover:text-chocolate underline underline-offset-4"
                >
                  Clear cart
                </button>
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted-brown">
                  <Clock size={13} aria-hidden="true" />
                  {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
