import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Localized } from '../../catalog/model'
import type { ShippingMethod, Totals } from '../../cart/lib/totals'
import type { CardBrand } from '../../checkout/lib/card'
import type { ChainLength } from '../../product/lib/pricing'

export const ORDERS_STORAGE_KEY = 'good-heart-orders'

export interface OrderItem {
  slug: string
  name: Localized
  length: ChainLength
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  createdAt: string
  email: string
  items: OrderItem[]
  totals: Totals
  discountCode: string | null
  shippingMethod: ShippingMethod
  shippingAddress: { fullName: string; department: string; city: string; address: string }
  /** Only the brand and last four digits are ever stored. */
  payment: { brand: CardBrand; last4: string }
  estimatedDelivery: { earliest: string; latest: string }
}

interface OrdersState {
  orders: Order[]
  addOrder: (order: Order) => void
  getOrder: (id: string) => Order | undefined
  clear: () => void
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
      getOrder: (id) => get().orders.find((order) => order.id === id),
      clear: () => set({ orders: [] }),
    }),
    { name: ORDERS_STORAGE_KEY, version: 1, storage: createJSONStorage(() => localStorage) },
  ),
)
