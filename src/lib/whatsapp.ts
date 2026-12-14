import { BUSINESS } from '../data/business'

/** Build a wa.me deep link with an encoded pre-filled message. */
export function buildWhatsAppLink(message: string): string {
  const text = encodeURIComponent(message)
  return `https://wa.me/${BUSINESS.whatsapp}?text=${text}`
}

export function orderWhatsAppLink(items: { name: string; qty: number; price: number | null }[]): string {
  const lines = [
    `Hi Bangalore Iyengar Bakery,`,
    `I'd like to place an order:`,
    '',
    ...items.map((i) => {
      const pricePart = i.price !== null ? ` — ₹${i.price}` : ''
      return `• ${i.name} × ${i.qty}${pricePart}`
    }),
    '',
    'Please confirm prices and availability.',
    `— from ${BUSINESS.name} website`,
  ]
  return buildWhatsAppLink(lines.join('\n'))
}

/** tel: link with digits-only number (drops the + for reliability). */
export function phoneHref(tel: string): string {
  return `tel:${tel}`
}
