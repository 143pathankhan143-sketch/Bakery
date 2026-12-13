import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { WHATSAPP_ORDER_MESSAGE } from '../data/business'

/** Floating WhatsApp order button, fixed bottom-right. */
export default function FloatingWhatsApp() {
  const link = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] grid place-items-center w-14 h-14 rounded-full bg-bakery-orange text-dark-chocolate shadow-warm hover:scale-110 active:scale-95 transition-transform duration-200"
    >
      <MessageCircle size={26} strokeWidth={2.2} aria-hidden="true" />
    </a>
  )
}
