export type ShippingMethod = 'standard' | 'express'

export const FREE_SHIPPING_THRESHOLD = 150000

export const SHIPPING_METHODS: Record<ShippingMethod, { price: number; businessDays: [number, number] }> = {
  standard: { price: 12000, businessDays: [3, 5] },
  express: { price: 22000, businessDays: [1, 2] },
}

interface DiscountRule {
  percent: number
  minSubtotal: number
}

export const DISCOUNT_CODES: Record<string, DiscountRule> = {
  GOODHEART10: { percent: 10, minSubtotal: 0 },
  SPARKLE15: { percent: 15, minSubtotal: 200000 },
}

export type DiscountValidation =
  | { ok: true; code: string }
  | { ok: false; reason: 'empty' | 'invalid' | 'minimum' }

export const validateDiscountCode = (rawCode: string, subtotal: number): DiscountValidation => {
  const code = rawCode.trim().toUpperCase()
  if (!code) return { ok: false, reason: 'empty' }
  const rule = DISCOUNT_CODES[code]
  if (!rule) return { ok: false, reason: 'invalid' }
  if (subtotal < rule.minSubtotal) return { ok: false, reason: 'minimum' }
  return { ok: true, code }
}

export interface Totals {
  subtotal: number
  discount: number
  shipping: number
  total: number
  /** Pesos still needed (after discount) to unlock free standard shipping. */
  freeShippingRemaining: number
}

export const calculateTotals = ({
  subtotal,
  discountCode,
  shippingMethod,
}: {
  subtotal: number
  discountCode?: string | null
  shippingMethod: ShippingMethod
}): Totals => {
  const validation = discountCode ? validateDiscountCode(discountCode, subtotal) : null
  const discount = validation?.ok ? Math.round((subtotal * DISCOUNT_CODES[validation.code].percent) / 100) : 0
  const discounted = subtotal - discount
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discounted)

  let shipping = SHIPPING_METHODS[shippingMethod].price
  if (subtotal === 0) shipping = 0
  else if (shippingMethod === 'standard' && freeShippingRemaining === 0) shipping = 0

  return { subtotal, discount, shipping, total: discounted + shipping, freeShippingRemaining }
}
