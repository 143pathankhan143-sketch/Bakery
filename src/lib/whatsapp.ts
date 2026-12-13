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

export interface CustomCakeRequest {
  flavorLabel: string
  sizeLabel: string
  frostingLabel: string
  toppingLabels: string[]
  message: string
}

/**
 * Build a WhatsApp deep link for a custom cake request.
 * Never claims the cake is ordered — the bakery confirms design,
 * price and availability via WhatsApp.
 */
export function buildCustomCakeLink(request: CustomCakeRequest): string {
  const lines = [
    `Hi Bangalore Iyengar Bakery,`,
    `I'd like to request a custom cake:`,
    '',
    `• Flavour: ${request.flavorLabel}`,
    `• Size: ${request.sizeLabel}`,
    `• Frosting: ${request.frostingLabel}`,
    `• Toppings: ${request.toppingLabels.length > 0 ? request.toppingLabels.join(', ') : 'No toppings'}`,
  ]
  const msg = request.message.trim()
  if (msg) lines.push(`• Cake message: "${msg}"`)
  lines.push(
    '',
    'Please confirm the design, price and availability.',
    `— from ${BUSINESS.name} website`,
  )
  return buildWhatsAppLink(lines.join('\n'))
}
