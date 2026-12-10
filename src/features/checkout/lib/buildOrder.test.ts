import { describe, expect, it } from 'vitest'
import { priceLines } from '../../cart/lib/pricedLines'
import { calculateTotals } from '../../cart/lib/totals'
import { buildOrder } from './buildOrder'

describe('buildOrder', () => {
  const lines = priceLines([{ slug: 'heart', length: 40, quantity: 2 }])
  const totals = calculateTotals({ subtotal: 115800, discountCode: 'GOODHEART10', shippingMethod: 'standard' })
  const order = buildOrder({
    lines,
    totals,
    discountCode: 'GOODHEART10',
    shippingMethod: 'standard',
    shipping: { fullName: ' Ana ', email: 'ana@example.com', phone: '3001234567', department: 'Antioquia', city: 'Medellín', address: 'Calle 10 # 43-12', notes: '' },
    card: { number: '4242 4242 4242 4242', name: 'Ana', expiry: '12/30', cvc: '123' },
    now: new Date(2026, 11, 9, 10),
    random: () => 0,
  })

  it('keeps only the card brand and last four digits', () => {
    expect(order.payment).toEqual({ brand: 'visa', last4: '4242' })
    const serialized = JSON.stringify(order)
    expect(serialized).not.toContain('4242 4242 4242 4242')
    expect(serialized).not.toContain('"cvc"')
    expect(serialized).not.toContain('12/30')
  })

  it('snapshots items, totals and delivery window', () => {
    expect(order.id).toBe('GH-261209-AAAA')
    expect(order.items).toEqual([{ slug: 'heart', name: { es: 'Corazón Lila', en: 'Lilac Heart' }, length: 40, quantity: 2, unitPrice: 57900 }])
    expect(order.totals).toBe(totals)
    expect(order.estimatedDelivery).toEqual({ earliest: '2026-12-14', latest: '2026-12-16' })
    expect(order.shippingAddress.fullName).toBe('Ana')
  })
})
