import { DEFAULT_ESTIMATED_FEE, DELIVERY_ZONES, PROMO_CODES, STORE_CONFIG, type CityId } from './config'
import { getBundlePricing, getProduct, isPurchasable, type Product } from './products'

export type CartLine =
  | { type: 'product'; id: string; qty: number }
  | { type: 'bundle'; id: string; qty: number }

export type DeliveryMethod = 'standard' | 'express'

export interface ResolvedLine {
  key: string
  type: CartLine['type']
  id: string
  qty: number
  name: string
  brand: string
  sku: string
  image: string
  images: string[]
  href: string
  unitPrice: number
  unitOldPrice: number | null
  lineTotal: number
  available: boolean
  product?: Product
  bundleProducts?: Product[]
}

export const lineKey = (line: Pick<CartLine, 'type' | 'id'>) => `${line.type}:${line.id}`

export function resolveLine(line: CartLine): ResolvedLine | null {
  if (line.type === 'product') {
    const product = getProduct(line.id)
    if (!product || product.price === null) return null
    return {
      key: lineKey(line),
      type: 'product',
      id: line.id,
      qty: line.qty,
      name: product.name,
      brand: product.brand,
      sku: product.sku,
      image: product.images[0],
      images: [product.images[0]],
      href: `/produit/${product.id}`,
      unitPrice: product.price,
      unitOldPrice: product.oldPrice ?? null,
      lineTotal: product.price * line.qty,
      available: isPurchasable(product),
      product,
    }
  }
  const pricing = getBundlePricing(line.id)
  if (!pricing) return null
  return {
    key: lineKey(line),
    type: 'bundle',
    id: line.id,
    qty: line.qty,
    name: pricing.bundle.name,
    brand: 'taurus',
    sku: pricing.bundle.id.toUpperCase(),
    image: pricing.products[0]?.images[0] ?? pricing.bundle.image,
    images: pricing.products.map((item) => item.images[0]),
    href: `/packs#${pricing.bundle.id}`,
    unitPrice: pricing.price,
    unitOldPrice: pricing.separateTotal,
    lineTotal: pricing.price * line.qty,
    available: pricing.available,
    bundleProducts: pricing.products,
  }
}

export interface CartTotals {
  lines: ResolvedLine[]
  itemCount: number
  subtotal: number
  /** Savings vs. reference prices (product promotions + pack savings). */
  priceSavings: number
  promo: { code: string; label: string; amount: number } | null
  promoError: string | null
  shipping: number
  shippingIsEstimate: boolean
  freeShippingEligible: boolean | null
  remainingForFreeShipping: number
  freeShippingReached: boolean
  total: number
  totalSavings: number
}

export function computeCart(
  cart: CartLine[],
  options: { promoCode?: string | null; city?: CityId | null; method?: DeliveryMethod } = {},
): CartTotals {
  const lines = cart.map(resolveLine).filter((item): item is ResolvedLine => item !== null)
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const priceSavings = lines.reduce(
    (sum, line) => sum + (line.unitOldPrice && line.unitOldPrice > line.unitPrice ? (line.unitOldPrice - line.unitPrice) * line.qty : 0),
    0,
  )

  let promo: CartTotals['promo'] = null
  let promoError: string | null = null
  if (options.promoCode) {
    const def = PROMO_CODES.find((item) => item.code === options.promoCode)
    if (!def) promoError = 'Ce code promo n’est pas valide.'
    else if (subtotal < def.minSubtotal) promoError = `Ce code est valable dès ${def.minSubtotal} MAD d’achat.`
    else {
      const amount = def.type === 'fixed' ? def.value : Math.round((subtotal * def.value) / 100)
      promo = { code: def.code, label: def.label, amount: Math.min(amount, subtotal) }
    }
  }

  const threshold = STORE_CONFIG.freeShippingThreshold
  const zone = options.city ? DELIVERY_ZONES.find((item) => item.id === options.city) : undefined
  const freeShippingReached = subtotal >= threshold
  const method = options.method ?? 'standard'
  let shipping = DEFAULT_ESTIMATED_FEE
  let freeShippingEligible: boolean | null = null
  if (zone) {
    freeShippingEligible = zone.freeShippingEligible
    if (method === 'express' && zone.expressFee !== null) shipping = zone.expressFee
    else shipping = zone.freeShippingEligible && freeShippingReached ? 0 : zone.standardFee
  } else if (freeShippingReached) {
    shipping = 0
  }
  if (itemCount === 0) shipping = 0

  const discount = promo?.amount ?? 0
  const total = Math.max(subtotal - discount, 0) + shipping
  return {
    lines,
    itemCount,
    subtotal,
    priceSavings,
    promo,
    promoError,
    shipping,
    shippingIsEstimate: !zone,
    freeShippingEligible,
    remainingForFreeShipping: Math.max(threshold - subtotal, 0),
    freeShippingReached,
    total,
    totalSavings: priceSavings + discount,
  }
}
