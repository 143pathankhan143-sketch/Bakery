import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, ShoppingBag } from 'lucide-react'
import { BUSINESS, WHATSAPP_ORDER_MESSAGE } from '../data/business'
import { useCart } from '../hooks/useCart'
import { lockScroll, unlockScroll } from '../lib/scrollLock'
import { buildWhatsAppLink } from '../lib/whatsapp'

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Bulk orders', href: '#bulk-orders' },
  { label: 'Offers', href: '#offers' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count, setOpen: setCartOpen } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape, and lock body scroll while it is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    lockScroll()
    return () => {
      document.removeEventListener('keydown', onKey)
      unlockScroll()
    }
  }, [open])

  // Close the menu when the viewport grows past the breakpoint that hides the panel,
  // otherwise the page would stay scroll-locked behind an invisible menu.
  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [open])

  const waLink = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(75,38,24,0.35)] border-b border-light-beige'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between gap-4 py-3" aria-label="Primary">
        {/* No aria-label: the accessible name comes from the visible brand text. */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-chocolate text-cream font-display font-bold text-base shadow-warm">
            BI
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-base sm:text-lg text-chocolate group-hover:text-bakery-orange transition-colors">
              {BUSINESS.name}
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.22em] text-muted-brown">Latur · Maharashtra</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 rounded-full text-chocolate/80 hover:text-chocolate hover:bg-light-beige/60 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={count > 0 ? `Open cart, ${count} item${count === 1 ? '' : 's'}` : 'Open cart'}
            className="relative grid place-items-center w-11 h-11 rounded-full border-2 border-chocolate text-chocolate hover:bg-chocolate hover:text-cream transition-colors"
          >
            <ShoppingBag size={19} aria-hidden="true" />
            {count > 0 && (
              <span
                key={count}
                className="cart-pop absolute -top-1.5 -right-1.5 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-bakery-orange text-dark-chocolate text-[0.68rem] font-bold ring-2 ring-cream"
              >
                {count}
              </span>
            )}
          </button>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent !px-4 !py-2.5 text-sm hidden sm:inline-flex"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Order on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="lg:hidden grid place-items-center w-11 h-11 rounded-full border-2 border-chocolate text-chocolate hover:bg-chocolate hover:text-cream transition-colors"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Always rendered so aria-controls resolves; hidden via class when closed. */}
      <div
        id="mobile-menu"
        className={`${open ? 'lg:hidden' : 'hidden'} border-t border-light-beige bg-cream/98 backdrop-blur-md`}
      >
        <ul className="container-x py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-chocolate hover:bg-light-beige/60"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
              <MessageCircle size={18} aria-hidden="true" />
              Order on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
