import { beforeEach, describe, expect, it } from 'vitest'
import { useWishlistStore, WISHLIST_STORAGE_KEY } from './wishlistStore'

describe('wishlist store', () => {
  beforeEach(() => useWishlistStore.getState().clear())

  it('toggles products in and out', () => {
    expect(useWishlistStore.getState().toggle('heart')).toBe(true)
    expect(useWishlistStore.getState().slugs).toEqual(['heart'])
    expect(useWishlistStore.getState().toggle('heart')).toBe(false)
    expect(useWishlistStore.getState().slugs).toEqual([])
  })

  it('adds the newest favorite first', () => {
    useWishlistStore.getState().toggle('heart')
    useWishlistStore.getState().toggle('cherry')
    expect(useWishlistStore.getState().slugs).toEqual(['cherry', 'heart'])
  })

  it('removes a product', () => {
    useWishlistStore.getState().toggle('heart')
    useWishlistStore.getState().remove('heart')
    expect(useWishlistStore.getState().slugs).toEqual([])
  })

  it('persists to localStorage', () => {
    useWishlistStore.getState().toggle('moon-dream')
    expect(JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) ?? '{}').state.slugs).toEqual(['moon-dream'])
  })
})
