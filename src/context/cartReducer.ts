import type { CartItem } from '../types/product'

export const MIN_QUANTITY = 1
export const MAX_QUANTITY = 99

export type CartAction =
  | { type: 'add'; productId: string; quantity?: number }
  | { type: 'setQuantity'; productId: string; quantity: number }
  | { type: 'remove'; productId: string }
  | { type: 'clear' }

export const normalizeQuantity = (quantity: number) =>
  Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(quantity || MIN_QUANTITY)))

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const quantity = normalizeQuantity(action.quantity ?? 1)
      const existing = state.find((item) => item.productId === action.productId)
      if (!existing) return [...state, { productId: action.productId, quantity }]
      return state.map((item) =>
        item.productId === action.productId
          ? { ...item, quantity: normalizeQuantity(item.quantity + quantity) }
          : item,
      )
    }
    case 'setQuantity':
      return state.map((item) =>
        item.productId === action.productId
          ? { ...item, quantity: normalizeQuantity(action.quantity) }
          : item,
      )
    case 'remove':
      return state.filter((item) => item.productId !== action.productId)
    case 'clear':
      return []
  }
}

export const getItemCount = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0)

export const getSubtotal = (items: CartItem[], prices: Record<string, number>) =>
  items.reduce((total, item) => total + (prices[item.productId] ?? 0) * item.quantity, 0)
