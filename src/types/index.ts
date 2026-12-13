/* Shared TypeScript types — single source of truth for data shapes. */

export interface AddressBlock {
  line1: string
  city: string
  state: string
  pin: string
  country: string
}

export interface OpeningHours {
  days: string
  openHour: string
  closeHour: string
}

export interface Rating {
  value: number
  max: number
  reviews: number
}

export interface BusinessInfo {
  name: string
  shortName: string
  tagline: string
  phoneDisplay: string
  phoneTel: string
  whatsapp: string
  address: AddressBlock
  hours: OpeningHours
  weeklyHoursApproximate: string
  rating: Rating
  mapsUrl: string
  weeklyNotes?: string
}

export type ProductCategory =
  | 'bread'
  | 'cakes'
  | 'cookies'
  | 'pastries'
  | 'puffs'
  | 'biscuits'
  | 'snacks'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  description: string
  /** Verified price in INR. null = unknown / unconfirmed — never invented. */
  price: number | null
  /** true = sample data, not real inventory. */
  isSample: boolean
  image?: string
  imageAlt?: string
}

export interface Offer {
  id: string
  title: string
  description: string
  badge: string
  /** Placeholder content — not a real promotion. */
  isPlaceholder: boolean
}

export interface CartItem {
  productId: string
  qty: number
}

export interface CartState {
  items: CartItem[]
}
