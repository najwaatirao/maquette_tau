'use client'

import { useSyncExternalStore } from 'react'
import { track } from './analytics'
import { computeCart, lineKey, type CartLine, type DeliveryMethod } from './cart-math'
import type { CityId } from './config'
import { getBundle, getBundlePricing, getProduct, isPurchasable } from './products'

export interface CheckoutInfo {
  firstName: string
  lastName: string
  phone: string
  email: string
  city: CityId | ''
  address: string
  address2: string
  postalCode: string
  notes: string
  method: DeliveryMethod
}

export interface OrderRecord {
  id: string
  createdAt: string
  lines: CartLine[]
  checkout: CheckoutInfo
  promoCode: string | null
  payment: 'cod' | 'online'
  total: number
}

export interface StoreState {
  hydrated: boolean
  cart: CartLine[]
  favorites: string[]
  compare: string[]
  recent: string[]
  recentSearches: string[]
  promoCode: string | null
  checkout: CheckoutInfo
  orders: OrderRecord[]
}

export const EMPTY_CHECKOUT: CheckoutInfo = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  address2: '',
  postalCode: '',
  notes: '',
  method: 'standard',
}

const INITIAL: StoreState = {
  hydrated: false,
  cart: [],
  favorites: [],
  compare: [],
  recent: [],
  recentSearches: [],
  promoCode: null,
  checkout: EMPTY_CHECKOUT,
  orders: [],
}

const STORAGE_KEY = 'taurus-maroc-store-v1'
const PERSISTED: (keyof StoreState)[] = [
  'cart',
  'favorites',
  'compare',
  'recent',
  'recentSearches',
  'promoCode',
  'checkout',
  'orders',
]

let state: StoreState = INITIAL
const listeners = new Set<() => void>()
let started = false

function read(): Partial<StoreState> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Partial<StoreState>) : {}
  } catch {
    return {}
  }
}

function sanitize(saved: Partial<StoreState>): StoreState {
  const cart = Array.isArray(saved.cart)
    ? saved.cart.filter(
        (line) =>
          line &&
          Number.isInteger(line.qty) &&
          line.qty > 0 &&
          (line.type === 'product' ? Boolean(getProduct(line.id)) : Boolean(getBundle(line.id))),
      )
    : []
  return {
    ...INITIAL,
    ...saved,
    checkout: { ...EMPTY_CHECKOUT, ...(saved.checkout ?? {}) },
    cart,
    hydrated: true,
  }
}

function emit() {
  for (const listener of listeners) listener()
}

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  state = sanitize(read())
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return
    state = sanitize(read())
    emit()
  })
}

function setState(updater: (prev: StoreState) => Partial<StoreState>) {
  state = { ...state, ...updater(state) }
  try {
    const persisted = Object.fromEntries(PERSISTED.map((key) => [key, state[key]]))
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted))
  } catch {
    // Storage may be unavailable (private mode); state remains in memory.
  }
  emit()
}

function subscribe(listener: () => void) {
  start()
  listeners.add(listener)
  // Hydration happens on subscribe; notify so the first client render picks up persisted data.
  queueMicrotask(listener)
  return () => listeners.delete(listener)
}

export function useStore<T>(selector: (s: StoreState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(INITIAL),
  )
}

export function useCartTotals() {
  const cart = useStore((s) => s.cart)
  const promoCode = useStore((s) => s.promoCode)
  const city = useStore((s) => s.checkout.city)
  const method = useStore((s) => s.checkout.method)
  const hydrated = useStore((s) => s.hydrated)
  return { hydrated, ...computeCart(cart, { promoCode, city: city || null, method }) }
}

export const MAX_QTY = 10

export const actions = {
  addProduct(id: string, qty = 1) {
    const product = getProduct(id)
    if (!product || !isPurchasable(product)) return false
    setState((prev) => {
      const existing = prev.cart.find((line) => line.type === 'product' && line.id === id)
      const cart = existing
        ? prev.cart.map((line) => (line === existing ? { ...line, qty: Math.min(line.qty + qty, MAX_QTY) } : line))
        : [...prev.cart, { type: 'product' as const, id, qty: Math.min(qty, MAX_QTY) }]
      return { cart }
    })
    track('add_to_cart', { value: (product.price ?? 0) * qty, items: [{ item_id: product.sku, item_name: product.name, price: product.price, quantity: qty }] })
    return true
  },
  /** Adds a bundle and removes one matching unit of each included product already in the cart. */
  addBundle(id: string) {
    const pricing = getBundlePricing(id)
    if (!pricing || !pricing.available) return false
    setState((prev) => {
      let cart = prev.cart
        .map((line) =>
          line.type === 'product' && pricing.bundle.productIds.includes(line.id) ? { ...line, qty: line.qty - 1 } : line,
        )
        .filter((line) => line.qty > 0)
      const existing = cart.find((line) => line.type === 'bundle' && line.id === id)
      cart = existing
        ? cart.map((line) => (line === existing ? { ...line, qty: Math.min(line.qty + 1, MAX_QTY) } : line))
        : [...cart, { type: 'bundle' as const, id, qty: 1 }]
      return { cart }
    })
    track('add_to_cart', { value: pricing.price, items: [{ item_id: id, item_name: pricing.bundle.name, price: pricing.price, quantity: 1 }] })
    return true
  },
  setQty(line: Pick<CartLine, 'type' | 'id'>, qty: number) {
    const safe = Math.max(1, Math.min(MAX_QTY, Math.floor(qty)))
    setState((prev) => ({
      cart: prev.cart.map((item) => (lineKey(item) === lineKey(line) ? { ...item, qty: safe } : item)),
    }))
  },
  remove(line: Pick<CartLine, 'type' | 'id'>) {
    let removed: { line: CartLine; index: number } | null = null
    setState((prev) => {
      const index = prev.cart.findIndex((item) => lineKey(item) === lineKey(line))
      if (index === -1) return {}
      removed = { line: prev.cart[index], index }
      return { cart: prev.cart.filter((_, i) => i !== index) }
    })
    if (removed) track('remove_from_cart', { item_id: (removed as { line: CartLine }).line.id })
    return removed as { line: CartLine; index: number } | null
  },
  restore(entry: { line: CartLine; index: number }) {
    setState((prev) => {
      if (prev.cart.some((item) => lineKey(item) === lineKey(entry.line))) return {}
      const cart = [...prev.cart]
      cart.splice(Math.min(entry.index, cart.length), 0, entry.line)
      return { cart }
    })
  },
  clearCart() {
    setState(() => ({ cart: [], promoCode: null }))
  },
  toggleFavorite(id: string) {
    let added = false
    setState((prev) => {
      added = !prev.favorites.includes(id)
      return { favorites: added ? [id, ...prev.favorites] : prev.favorites.filter((item) => item !== id) }
    })
    if (added) track('add_to_wishlist', { item_id: id })
    return added
  },
  addFavorite(id: string) {
    setState((prev) => (prev.favorites.includes(id) ? {} : { favorites: [id, ...prev.favorites] }))
  },
  /** Returns false when the comparator already holds 4 products. */
  toggleCompare(id: string) {
    let ok = true
    setState((prev) => {
      if (prev.compare.includes(id)) return { compare: prev.compare.filter((item) => item !== id) }
      if (prev.compare.length >= 4) {
        ok = false
        return {}
      }
      return { compare: [...prev.compare, id] }
    })
    return ok
  },
  setCompare(ids: string[]) {
    setState(() => ({ compare: ids.slice(0, 4) }))
  },
  addRecent(id: string) {
    setState((prev) => ({ recent: [id, ...prev.recent.filter((item) => item !== id)].slice(0, 8) }))
  },
  addRecentSearch(query: string) {
    const q = query.trim()
    if (!q) return
    setState((prev) => ({
      recentSearches: [q, ...prev.recentSearches.filter((item) => item.toLowerCase() !== q.toLowerCase())].slice(0, 5),
    }))
  },
  clearRecentSearches() {
    setState(() => ({ recentSearches: [] }))
  },
  setPromo(code: string | null) {
    setState(() => ({ promoCode: code ? code.trim().toUpperCase() : null }))
  },
  updateCheckout(patch: Partial<CheckoutInfo>) {
    setState((prev) => ({ checkout: { ...prev.checkout, ...patch } }))
  },
  /** Records the order once, then clears the cart. Returns the order id. */
  placeOrder(payment: OrderRecord['payment']) {
    const snapshot = state
    const totals = computeCart(snapshot.cart, {
      promoCode: snapshot.promoCode,
      city: snapshot.checkout.city || null,
      method: snapshot.checkout.method,
    })
    const id = `TM-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`
    const order: OrderRecord = {
      id,
      createdAt: new Date().toISOString(),
      lines: snapshot.cart,
      checkout: snapshot.checkout,
      promoCode: totals.promo?.code ?? null,
      payment,
      total: totals.total,
    }
    setState((prev) => ({ orders: [order, ...prev.orders].slice(0, 10), cart: [], promoCode: null }))
    return order
  },
}
