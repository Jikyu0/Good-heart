import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { getProduct } from '../../catalog/data/products'
import type { ChainLength } from '../../product/lib/pricing'
import { addLine, removeLine, updateLineQuantity, type CartLine } from '../lib/cartLines'
import { subtotalOf } from '../lib/pricedLines'
import { validateDiscountCode, type DiscountValidation } from '../lib/totals'

export const CART_STORAGE_KEY = 'good-heart-cart'

interface CartState {
  lines: CartLine[]
  discountCode: string | null
  isOpen: boolean
  addItem: (slug: string, length: ChainLength, quantity: number) => number
  setQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  applyDiscount: (code: string) => DiscountValidation
  removeDiscount: () => void
  clear: () => void
  openDrawer: () => void
  closeDrawer: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      discountCode: null,
      isOpen: false,
      addItem: (slug, length, quantity) => {
        const product = getProduct(slug)
        if (!product) return 0
        const result = addLine(get().lines, { slug, length, quantity }, product.stock)
        set({ lines: result.lines })
        return result.added
      },
      setQuantity: (id, quantity) => {
        const slug = id.split(':')[0]
        const stock = getProduct(slug)?.stock ?? 0
        set({ lines: updateLineQuantity(get().lines, id, quantity, stock) })
      },
      removeItem: (id) => set({ lines: removeLine(get().lines, id) }),
      applyDiscount: (code) => {
        const result = validateDiscountCode(code, subtotalOf(get().lines))
        if (result.ok) set({ discountCode: result.code })
        return result
      },
      removeDiscount: () => set({ discountCode: null }),
      clear: () => set({ lines: [], discountCode: null }),
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines, discountCode }) => ({ lines, discountCode }),
    },
  ),
)

type CartSnapshot = Pick<CartState, 'lines'>

export const selectItemCount = (state: CartSnapshot): number =>
  state.lines.reduce((sum, line) => sum + line.quantity, 0)

export const selectSubtotal = (state: CartSnapshot): number => subtotalOf(state.lines)
