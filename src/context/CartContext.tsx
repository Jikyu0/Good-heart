import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { products } from '../data/products'
import type { CartItem } from '../types/product'
import { cartReducer, getItemCount, getSubtotal } from './cartReducer'

const STORAGE_KEY = 'good-heart-cart'

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []
    const ids = new Set(products.map((product) => product.id))
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' && item !== null &&
        'productId' in item && typeof item.productId === 'string' && ids.has(item.productId) &&
        'quantity' in item && typeof item.quantity === 'number' && item.quantity >= 1,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const prices = Object.fromEntries(products.map((product) => [product.id, product.price]))
    return {
      items,
      itemCount: getItemCount(items),
      subtotal: getSubtotal(items, prices),
      addItem: (productId, quantity) => dispatch({ type: 'add', productId, quantity }),
      setQuantity: (productId, quantity) => dispatch({ type: 'setQuantity', productId, quantity }),
      removeItem: (productId) => dispatch({ type: 'remove', productId }),
      clearCart: () => dispatch({ type: 'clear' }),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
