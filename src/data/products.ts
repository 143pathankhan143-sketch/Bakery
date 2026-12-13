import type { Product } from '../types'

/**
 * Sample menu — NOT real inventory or prices.
 * The bakery hasn't published a menu with confirmed prices, so
 * every product is marked `isSample: true` and `price: null`.
 * Prices are confirmed with the customer over WhatsApp.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'whole-wheat-loaf',
    name: 'Whole Wheat Loaf',
    category: 'bread',
    description: 'Freshly baked whole wheat loaf — soft inside, golden crunchy crust.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/whole-wheat-loaf.jpg`,
    imageAlt: 'Whole wheat loaf (sample photography)',
  },
  {
    id: 'baguette',
    name: 'Toasted Baguette',
    category: 'bread',
    description: 'Classic French-style baguette, lightly toasted with 3 diagonal scores.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/baguette.jpg`,
    imageAlt: 'Baguette (sample photography)',
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'cakes',
    description: 'Rich two-layer chocolate cake with glossy glaze, cherry on top.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/chocolate-cake.jpg`,
    imageAlt: 'Chocolate cake slice (sample photography)',
  },
  {
    id: 'chocolate-chip-cookies',
    name: 'Chocolate Chip Cookies',
    category: 'cookies',
    description: 'Generously choc-chipped, warm and chewy-soft, made to order.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/chocolate-chip-cookies.jpg`,
    imageAlt: 'Chocolate chip cookies (sample photography)',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'pastries',
    description: 'Flaky butter crescents — crisp outside, tender inside.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/butter-croissant.jpg`,
    imageAlt: 'Butter croissants (sample photography)',
  },
  {
    id: 'star-puff',
    name: 'Star Puff',
    category: 'puffs',
    description: 'Star-shaped puff pastry, light and golden, made to order.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/star-puff.jpg`,
    imageAlt: 'Star-shaped puff pastry (sample photography)',
  },
  {
    id: 'cream-tea-biscuits',
    name: 'Cream Tea Biscuits',
    category: 'biscuits',
    description: 'Round, glazed tea biscuits with a crimped edge — the classic British sandwich cookie.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/cream-tea-biscuits.jpg`,
    imageAlt: 'Cream tea biscuits (sample photography)',
  },
  {
    id: 'caramel-sweet-buns',
    name: 'Caramel Sweet Buns',
    category: 'snacks',
    description: 'Soft sweet buns with a glossy caramel glaze.',
    price: null,
    isSample: true,
    image: `${import.meta.env.BASE_URL}images/products/caramel-sweet-buns.jpg`,
    imageAlt: 'Caramel sweet buns (sample photography)',
  },
]

export const CATEGORY_LABELS: Record<Product['category'], string> = {
  bread: 'Fresh Bread',
  cakes: 'Cakes',
  cookies: 'Cookies',
  pastries: 'Pastries',
  puffs: 'Puffs',
  biscuits: 'Biscuits',
  snacks: 'Snacks',
}

export const CATEGORY_ORDER: Product['category'][] = [
  'bread',
  'cakes',
  'cookies',
  'pastries',
  'puffs',
  'biscuits',
  'snacks',
]

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}
