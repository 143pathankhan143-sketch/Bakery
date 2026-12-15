import { describe, expect, it } from 'vitest'
import { buildWhatsAppLink, orderWhatsAppLink, phoneHref } from './whatsapp'

describe('buildWhatsAppLink', () => {
  it('builds a wa.me deep link with the encoded message', () => {
    expect(buildWhatsAppLink('Hello & bye')).toBe('https://wa.me/919511620292?text=Hello%20%26%20bye')
  })
})

describe('orderWhatsAppLink', () => {
  it('lists each item with quantity and keeps unpriced items honest', () => {
    const link = orderWhatsAppLink([
      { name: 'Whole wheat loaf', qty: 2, price: null },
      { name: 'Butter croissant', qty: 1, price: 40 },
    ])
    expect(link.startsWith('https://wa.me/919511620292?text=')).toBe(true)
    const text = decodeURIComponent(link.split('?text=')[1] ?? '')
    expect(text).toContain('• Whole wheat loaf × 2')
    expect(text).toContain('• Butter croissant × 1 — ₹40')
    expect(text).toContain('Please confirm prices and availability.')
  })
})

describe('phoneHref', () => {
  it('passes the number through to a tel: link', () => {
    expect(phoneHref('919511620292')).toBe('tel:919511620292')
  })
})
