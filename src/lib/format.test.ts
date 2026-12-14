import { describe, expect, it } from 'vitest'
import { formatINR } from './format'

describe('formatINR', () => {
  it('formats zero with two decimals', () => {
    expect(formatINR(0)).toBe('₹0.00')
  })

  it('groups thousands in the Indian numbering system', () => {
    expect(formatINR(1234)).toBe('₹1,234.00')
    expect(formatINR(49999.99)).toBe('₹49,999.99')
  })

  it('always shows the paisa digits', () => {
    expect(formatINR(99.5)).toBe('₹99.50')
  })
})
