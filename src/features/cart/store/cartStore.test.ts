import { beforeEach, describe, expect, it } from 'vitest'
import { getProduct } from '../../catalog/data/products'
import { CART_STORAGE_KEY, selectItemCount, selectSubtotal, useCartStore } from './cartStore'

const heart = getProduct('heart')!

describe('cart store', () => {
  beforeEach(() => {
    useCartStore.getState().clear()
    useCartStore.setState({ isOpen: false })
  })

  it('adds items and reports how many were added', () => {
    const added = useCartStore.getState().addItem('heart', 35, 2)
    expect(added).toBe(2)
    expect(useCartStore.getState().lines).toEqual([{ slug: 'heart', length: 35, quantity: 2 }])
  })

  it('caps quantities at the product stock', () => {
    const added = useCartStore.getState().addItem('heart', 35, heart.stock + 5)
    expect(added).toBe(heart.stock)
  })

  it('ignores unknown products', () => {
    expect(useCartStore.getState().addItem('nope', 35, 1)).toBe(0)
    expect(useCartStore.getState().lines).toEqual([])
  })

  it('updates and removes lines', () => {
    const store = useCartStore.getState()
    store.addItem('heart', 35, 1)
    store.addItem('cherry', 40, 1)
    useCartStore.getState().setQuantity('heart:35', 3)
    useCartStore.getState().removeItem('cherry:40')
    expect(useCartStore.getState().lines).toEqual([{ slug: 'heart', length: 35, quantity: 3 }])
  })

  it('computes item count and subtotal including length surcharges', () => {
    useCartStore.getState().addItem('heart', 35, 2)
    useCartStore.getState().addItem('heart', 45, 1)
    const state = useCartStore.getState()
    expect(selectItemCount(state)).toBe(3)
    expect(selectSubtotal(state)).toBe(heart.price * 2 + heart.price + 6000)
  })

  it('applies valid discount codes and rejects invalid ones', () => {
    useCartStore.getState().addItem('heart', 35, 1)
    expect(useCartStore.getState().applyDiscount('nope')).toEqual({ ok: false, reason: 'invalid' })
    expect(useCartStore.getState().discountCode).toBeNull()
    expect(useCartStore.getState().applyDiscount('goodheart10')).toEqual({ ok: true, code: 'GOODHEART10' })
    expect(useCartStore.getState().discountCode).toBe('GOODHEART10')
    useCartStore.getState().removeDiscount()
    expect(useCartStore.getState().discountCode).toBeNull()
  })

  it('opens and closes the drawer', () => {
    useCartStore.getState().openDrawer()
    expect(useCartStore.getState().isOpen).toBe(true)
    useCartStore.getState().closeDrawer()
    expect(useCartStore.getState().isOpen).toBe(false)
  })

  it('persists lines and discount but not drawer state', () => {
    useCartStore.getState().addItem('heart', 40, 1)
    useCartStore.getState().applyDiscount('GOODHEART10')
    useCartStore.getState().openDrawer()
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '{}')
    expect(stored.state).toEqual({ lines: [{ slug: 'heart', length: 40, quantity: 1 }], discountCode: 'GOODHEART10' })
  })

  it('clears everything', () => {
    useCartStore.getState().addItem('heart', 40, 1)
    useCartStore.getState().applyDiscount('GOODHEART10')
    useCartStore.getState().clear()
    expect(useCartStore.getState()).toMatchObject({ lines: [], discountCode: null })
  })
})
