/**
 * Custom Cake Studio — editable option definitions (single source of truth).
 *
 * IMPORTANT (honesty policy):
 * - This is a SAMPLE builder. No prices, weights, or real-order guarantees.
 * - Every design & price is confirmed by the bakery via WhatsApp; the app
 *   never pre-confirms orders.
 */

export interface CakeFlavor {
  id: string
  label: string
  sponge: string // 3D sponge color
}

export const CAKE_FLAVORS: CakeFlavor[] = [
  { id: 'vanilla', label: 'Vanilla Cream', sponge: '#F3DFC0' },
  { id: 'chocolate', label: "Devil's Chocolate", sponge: '#5A382A' },
  { id: 'whole-wheat', label: 'Whole Wheat', sponge: '#8A5A33' },
  { id: 'carrot', label: 'Carrot Spice', sponge: '#D9A05B' },
]

export interface CakeSize {
  id: string
  label: string
  scale: number
}

export const CAKE_SIZES: CakeSize[] = [
  { id: '6in', label: '6"', scale: 0.8 },
  { id: '8in', label: '8"', scale: 1.0 },
  { id: '10in', label: '10"', scale: 1.18 },
]

export interface CakeFrosting {
  id: string
  label: string
  color: string // 3D frosting color
}

export const CAKE_FROSTINGS: CakeFrosting[] = [
  { id: 'vanilla', label: 'Vanilla Cream', color: '#FFFCF6' },
  { id: 'chocolate', label: 'Chocolate Glaze', color: '#30170F' },
  { id: 'caramel', label: 'Caramel Drizzle', color: '#C87539' },
]

export interface CakeTopping {
  id: string
  label: string
}

export const CAKE_TOPPINGS: CakeTopping[] = [
  { id: 'cherry', label: 'Cherry' },
  { id: 'strawberries', label: 'Strawberries' },
  { id: 'blueberries', label: 'Blueberries' },
  { id: 'chocolate-drizzle', label: 'Chocolate Drizzle' },
  { id: 'sprinkles', label: 'Sprinkles' },
]

export interface CustomCakeSpec {
  flavor: string
  size: string
  frosting: string
  toppings: string[]
  message: string
}

export const DEFAULT_CAKE_SPEC: CustomCakeSpec = {
  flavor: 'chocolate',
  size: '8in',
  frosting: 'chocolate',
  toppings: ['cherry', 'chocolate-drizzle'],
  message: '',
}

export function labelFor<T extends { id: string; label: string }>(options: T[], id: string, fallback: string): string {
  return options.find((o) => o.id === id)?.label ?? fallback
}

export function flavorLabel(id: string): string {
  return labelFor(CAKE_FLAVORS, id, 'Vanilla Cream')
}

export function sizeLabel(id: string): string {
  return labelFor(CAKE_SIZES, id, '8"')
}

export function frostingLabel(id: string): string {
  return labelFor(CAKE_FROSTINGS, id, 'Vanilla Cream')
}

export function toppingLabels(ids: string[]): string[] {
  return ids
    .map((id) => labelFor(CAKE_TOPPINGS as { id: string; label: string }[], id, id))
    .filter(Boolean)
}
