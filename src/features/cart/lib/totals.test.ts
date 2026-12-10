import { describe, expect, it } from 'vitest'
import {
  calculateTotals,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_METHODS,
  validateDiscountCode,
} from './totals'

describe('validateDiscountCode', () => {
  it('accepts GOODHEART10 case-insensitively and trims spaces', () => {
    expect(validateDiscountCode('  goodheart10 ', 50000)).toEqual({ ok: true, code: 'GOODHEART10' })
  })

  it('rejects unknown codes', () => {
    expect(validateDiscountCode('FREEPLEASE', 50000)).toEqual({ ok: false, reason: 'invalid' })
  })

  it('rejects empty codes', () => {
    expect(validateDiscountCode('   ', 50000)).toEqual({ ok: false, reason: 'empty' })
  })

  it('rejects codes whose minimum subtotal is not met', () => {
    expect(validateDiscountCode('SPARKLE15', 100000)).toEqual({ ok: false, reason: 'minimum' })
    expect(validateDiscountCode('SPARKLE15', 200000)).toEqual({ ok: true, code: 'SPARKLE15' })
  })
})

describe('calculateTotals', () => {
  it('charges flat standard shipping under the free-shipping threshold', () => {
    const totals = calculateTotals({ subtotal: 100000, shippingMethod: 'standard' })
    expect(totals).toMatchObject({
      subtotal: 100000,
      discount: 0,
      shipping: SHIPPING_METHODS.standard.price,
      total: 100000 + SHIPPING_METHODS.standard.price,
      freeShippingRemaining: FREE_SHIPPING_THRESHOLD - 100000,
    })
  })

  it('makes standard shipping free at the threshold', () => {
    const totals = calculateTotals({ subtotal: FREE_SHIPPING_THRESHOLD, shippingMethod: 'standard' })
    expect(totals.shipping).toBe(0)
    expect(totals.freeShippingRemaining).toBe(0)
    expect(totals.total).toBe(FREE_SHIPPING_THRESHOLD)
  })

  it('always charges express shipping', () => {
    expect(calculateTotals({ subtotal: 300000, shippingMethod: 'express' }).shipping).toBe(SHIPPING_METHODS.express.price)
  })

  it('applies a 10% discount with GOODHEART10, rounded to whole pesos', () => {
    const totals = calculateTotals({ subtotal: 129700, discountCode: 'GOODHEART10', shippingMethod: 'standard' })
    expect(totals.discount).toBe(12970)
    expect(totals.total).toBe(129700 - 12970 + SHIPPING_METHODS.standard.price)
  })

  it('evaluates the free-shipping threshold after the discount', () => {
    const totals = calculateTotals({ subtotal: 160000, discountCode: 'GOODHEART10', shippingMethod: 'standard' })
    expect(totals.discount).toBe(16000)
    expect(totals.shipping).toBe(SHIPPING_METHODS.standard.price)
  })

  it('ignores invalid discount codes', () => {
    expect(calculateTotals({ subtotal: 100000, discountCode: 'NOPE', shippingMethod: 'standard' }).discount).toBe(0)
  })

  it('charges no shipping for an empty cart', () => {
    expect(calculateTotals({ subtotal: 0, shippingMethod: 'standard' })).toMatchObject({ shipping: 0, total: 0 })
  })
})
