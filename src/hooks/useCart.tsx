import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem, Product } from '../types'
import { PRODUCTS, getProductById } from '../data/products'
import { orderWhatsAppLink } from '../lib/whatsapp'

const STORAGE_KEY = 'bi-bakery-cart-v1'
const MAX_QTY_PER_ITEM = 99

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    const valid = parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).productId === 'string' &&
        typeof (entry as CartItem).qty === 'number' &&
        getProductById((entry as CartItem).productId) !== undefined,
    )
    return valid
      .map((entry) => ({
        productId: entry.productId,
        qty: Math.min(MAX_QTY_PER_ITEM, Math.max(1, Math.floor(entry.qty))),
      }))
      .filter((entry) => entry.qty > 0)
  } catch {
    return []
  }
}

export interface DetailedCartItem {
  product: Product
  qty: number
}

interface CartContextValue {
  items: CartItem[]
  count: number
  details: DetailedCartItem[]
  total: number | null
  totalKnown: boolean
  orderLink: string | null
  open: boolean
  setOpen: (open: boolean) => void
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readInitialCart())
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage full/unavailable — cart still works in memory
    }
  }, [items])

  const addItem = useCallback((productId: string) => {
    if (!getProductById(productId)) return
    setItems((current) => {
      const existing = current.find((it) => it.productId === productId)
      if (existing) {
        return current.map((it) =>
          it.productId === productId ? { ...it, qty: Math.min(MAX_QTY_PER_ITEM, it.qty + 1) } : it,
        )
      }
      return [...current, { productId, qty: 1 }]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((current) => current.filter((it) => it.productId !== productId))
  }, [])

  const setQty = useCallback((productId: string, qty: number) => {
    setItems((current) => {
      const normalized = Number.isFinite(qty) ? Math.floor(qty) : 0
      if (normalized <= 0) return current.filter((it) => it.productId !== productId)
      const clamped = Math.min(MAX_QTY_PER_ITEM, normalized)
      return current.map((it) => (it.productId === productId ? { ...it, qty: clamped } : it))
    })
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const details = useMemo<DetailedCartItem[]>(
    () =>
      items
        .map((it) => ({ product: getProductById(it.productId), qty: it.qty }))
        .filter((row): row is DetailedCartItem => row.product !== undefined),
    [items],
  )

  const count = useMemo(() => items.reduce((sum, it) => sum + it.qty, 0), [items])

  const { total, totalKnown } = useMemo(() => {
    const known = details.filter((d) => d.product.price !== null)
    const unknown = details.filter((d) => d.product.price === null)
    if (unknown.length > 0) return { total: null as number | null, totalKnown: false }
    const t = known.reduce((sum, d) => sum + (d.product.price ?? 0) * d.qty, 0)
    return { total: t, totalKnown: true }
  }, [details])

  const orderLink = useMemo(() => {
    if (details.length === 0) return null
    return orderWhatsAppLink(
      details.map((d) => ({ name: d.product.name, qty: d.qty, price: d.product.price })),
    )
  }, [details])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      details,
      total,
      totalKnown,
      orderLink,
      open,
      setOpen,
      addItem,
      removeItem,
      setQty,
      clear,
    }),
    [items, count, details, total, totalKnown, orderLink, open, addItem, removeItem, setQty, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

/** Re-export for the cart drawer to find a product by id if needed. */
export { PRODUCTS }
