import { SHIPPING_METHODS, type ShippingMethod } from '../../cart/lib/totals'

export const addBusinessDays = (start: Date, days: number): Date => {
  const result = new Date(start)
  let remaining = days
  while (remaining > 0) {
    result.setDate(result.getDate() + 1)
    const weekday = result.getDay()
    if (weekday !== 0 && weekday !== 6) remaining -= 1
  }
  return result
}

export const estimateDelivery = (method: ShippingMethod, from: Date): { earliest: Date; latest: Date } => {
  const [min, max] = SHIPPING_METHODS[method].businessDays
  return { earliest: addBusinessDays(from, min), latest: addBusinessDays(from, max) }
}
