import { useMemo } from 'react'
import { priceLines } from '../lib/pricedLines'
import { calculateTotals, type ShippingMethod } from '../lib/totals'
import { useCartStore } from '../store/cartStore'

export const useCartSummary = (shippingMethod: ShippingMethod = 'standard') => {
  const lines = useCartStore((state) => state.lines)
  const discountCode = useCartStore((state) => state.discountCode)
  return useMemo(() => {
    const priced = priceLines(lines)
    const subtotal = priced.reduce((sum, line) => sum + line.lineTotal, 0)
    return { lines: priced, discountCode, totals: calculateTotals({ subtotal, discountCode, shippingMethod }) }
  }, [lines, discountCode, shippingMethod])
}
