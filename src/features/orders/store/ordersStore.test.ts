import { beforeEach, describe, expect, it } from 'vitest'
import { ORDERS_STORAGE_KEY, useOrdersStore, type Order } from './ordersStore'

const order: Order = {
  id: 'GH-261209-ABCD',
  createdAt: '2026-12-09T10:00:00.000Z',
  email: 'ana@example.com',
  items: [{ slug: 'heart', length: 35, quantity: 1, unitPrice: 54900, name: { es: 'Corazón Lila', en: 'Lilac Heart' } }],
  totals: { subtotal: 54900, discount: 0, shipping: 12000, total: 66900, freeShippingRemaining: 95100 },
  discountCode: null,
  shippingMethod: 'standard',
  shippingAddress: { fullName: 'Ana Pérez', department: 'Antioquia', city: 'Medellín', address: 'Calle 10 # 43-12' },
  payment: { brand: 'visa', last4: '4242' },
  estimatedDelivery: { earliest: '2026-12-14', latest: '2026-12-16' },
}

describe('orders store', () => {
  beforeEach(() => useOrdersStore.getState().clear())

  it('adds orders newest first and finds them by id', () => {
    useOrdersStore.getState().addOrder(order)
    useOrdersStore.getState().addOrder({ ...order, id: 'GH-261210-ZZZZ' })
    expect(useOrdersStore.getState().orders.map((entry) => entry.id)).toEqual(['GH-261210-ZZZZ', 'GH-261209-ABCD'])
    expect(useOrdersStore.getState().getOrder('GH-261209-ABCD')?.email).toBe('ana@example.com')
  })

  it('persists orders without full card data', () => {
    useOrdersStore.getState().addOrder(order)
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY) ?? ''
    expect(raw).toContain('"last4":"4242"')
    expect(raw).not.toMatch(/\d{12,}/)
  })
})
