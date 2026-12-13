import type { BusinessInfo } from '../types'

/**
 * Single source of truth for all real business data.
 * Only verified information — do NOT add invented details here.
 *
 * Source: provided business details (Google listing).
 */
export const BUSINESS: BusinessInfo = {
  name: 'Bangalore Iyengar Bakery',
  shortName: 'BI Bakery',
  tagline: 'Fresh bread, cakes, croissants, cookies & pastries — baked and served daily.',
  phoneDisplay: '+91 95116 20292',
  phoneTel: '+919511620292',
  whatsapp: '919511620292',
  address: {
    line1: 'Ausa Road, Adarsh Colony, Adarsh Nagar',
    city: 'Latur',
    state: 'Maharashtra',
    pin: '413531',
    country: 'India',
  },
  hours: {
    days: 'Daily',
    openHour: '6:30 AM',
    closeHour: '10:30 PM',
  },
  weeklyHoursApproximate: '~112 hours / week',
  rating: {
    value: 4.0,
    max: 5,
    reviews: 372,
  },
  mapsUrl: 'https://maps.google.com/?cid=7121657621025283187',
} as const

export const WHATSAPP_ORDER_MESSAGE =
  "Hi, I'd like to order from Bangalore Iyengar Bakery. Please share the menu and prices."
