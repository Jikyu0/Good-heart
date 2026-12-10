import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const WISHLIST_STORAGE_KEY = 'good-heart-wishlist'

interface WishlistState {
  slugs: string[]
  /** Returns true when the product ends up in the wishlist. */
  toggle: (slug: string) => boolean
  remove: (slug: string) => void
  clear: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const isSaved = get().slugs.includes(slug)
        set({ slugs: isSaved ? get().slugs.filter((entry) => entry !== slug) : [slug, ...get().slugs] })
        return !isSaved
      },
      remove: (slug) => set({ slugs: get().slugs.filter((entry) => entry !== slug) }),
      clear: () => set({ slugs: [] }),
    }),
    { name: WISHLIST_STORAGE_KEY, version: 1, storage: createJSONStorage(() => localStorage) },
  ),
)
