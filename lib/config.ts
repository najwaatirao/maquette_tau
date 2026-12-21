/**
 * Commercial configuration for the prototype.
 * DEMO VALUES: every amount below is a mock commercial condition that requires
 * approval by Taurus Maroc before production. Amounts are integers in MAD.
 */

export const STORE_CONFIG = {
  currency: 'MAD',
  /** Free shipping threshold on merchandise subtotal (demo, pending approval). */
  freeShippingThreshold: 700,
  supportPhone: '+212 5 22 00 00 00', // DEMO: replace with the verified customer service number
  supportPhoneHref: 'tel:+212522000000',
  supportEmail: 'contact@taurusmaroc.ma', // DEMO: confirm the official address
  warrantyYears: 2,
} as const

export type CityId = 'casablanca' | 'rabat' | 'marrakech' | 'tanger' | 'agadir' | 'fes' | 'autre'

export interface DeliveryZone {
  id: CityId
  label: string
  /** Standard delivery fee in MAD (demo). */
  standardFee: number
  /** Whether the free shipping threshold applies to this zone (demo). */
  freeShippingEligible: boolean
  /** Express delivery fee if offered in this zone (demo). */
  expressFee: number | null
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'casablanca', label: 'Casablanca', standardFee: 39, freeShippingEligible: true, expressFee: 69 },
  { id: 'rabat', label: 'Rabat', standardFee: 39, freeShippingEligible: true, expressFee: 69 },
  { id: 'marrakech', label: 'Marrakech', standardFee: 39, freeShippingEligible: true, expressFee: null },
  { id: 'tanger', label: 'Tanger', standardFee: 39, freeShippingEligible: true, expressFee: null },
  { id: 'agadir', label: 'Agadir', standardFee: 39, freeShippingEligible: true, expressFee: null },
  { id: 'fes', label: 'Fès', standardFee: 39, freeShippingEligible: true, expressFee: null },
  { id: 'autre', label: 'Autre ville', standardFee: 59, freeShippingEligible: false, expressFee: null },
]

/** Fee shown before a city is chosen (demo). */
export const DEFAULT_ESTIMATED_FEE = 39

export interface PromoCode {
  code: string
  label: string
  type: 'fixed' | 'percent'
  value: number
  minSubtotal: number
}

/** DEMO promo codes for the prototype. */
export const PROMO_CODES: PromoCode[] = [
  { code: 'BIENVENUE', label: '50 MAD offerts dès 500 MAD', type: 'fixed', value: 50, minSubtotal: 500 },
  { code: 'RAMADAN5', label: '5 % de réduction dès 800 MAD', type: 'percent', value: 5, minSubtotal: 800 },
]

/** Bundle prices are configured here; savings are always computed from product prices. */
export const BUNDLE_PRICES: Record<string, number> = {
  'pack-preparation-ramadan': 799,
  'pack-petit-dejeuner': 829,
  'pack-cuisine-familiale': 2099,
}
