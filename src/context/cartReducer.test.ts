import { describe, expect, it } from 'vitest'
import { cartReducer, getSubtotal } from './cartReducer'

describe('cartReducer', () => {
  it('adds a product for the first time', () => {
    expect(cartReducer([], { type: 'add', productId: 'a' })).toEqual([{ productId: 'a', quantity: 1 }])
  })

  it('increments the quantity when adding the same product again', () => {
    const state = [{ productId: 'a', quantity: 1 }]
    expect(cartReducer(state, { type: 'add', productId: 'a', quantity: 2 })).toEqual([{ productId: 'a', quantity: 3 }])
  })

  it('changes a product quantity', () => {
    const state = [{ productId: 'a', quantity: 1 }]
    expect(cartReducer(state, { type: 'setQuantity', productId: 'a', quantity: 4 })).toEqual([{ productId: 'a', quantity: 4 }])
  })

  it('removes a product', () => {
    const state = [{ productId: 'a', quantity: 1 }, { productId: 'b', quantity: 2 }]
    expect(cartReducer(state, { type: 'remove', productId: 'a' })).toEqual([{ productId: 'b', quantity: 2 }])
  })

  it('calculates the subtotal', () => {
    const state = [{ productId: 'a', quantity: 2 }, { productId: 'b', quantity: 3 }]
    expect(getSubtotal(state, { a: 10.5, b: 5 })).toBe(36)
  })
})
