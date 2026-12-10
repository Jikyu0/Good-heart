import { toIsoDay } from '../../../shared/lib/dates'
import type { PricedLine } from '../../cart/lib/pricedLines'
import type { ShippingMethod, Totals } from '../../cart/lib/totals'
import type { Order } from '../../orders/store/ordersStore'
import { createOrderNumber } from '../../orders/lib/orderNumber'
import { detectCardBrand, digitsOnly, type CardFormValues } from './card'
import { estimateDelivery } from './delivery'
import type { ShippingFormValues } from './shippingForm'

interface BuildOrderInput {
  lines: PricedLine[]
  totals: Totals
  discountCode: string | null
  shippingMethod: ShippingMethod
  shipping: ShippingFormValues
  card: CardFormValues
  now?: Date
  random?: () => number
}

/** Builds the order snapshot. Only the card brand and last four digits survive. */
export const buildOrder = ({ lines, totals, discountCode, shippingMethod, shipping, card, now = new Date(), random }: BuildOrderInput): Order => {
  const delivery = estimateDelivery(shippingMethod, now)
  return {
    id: createOrderNumber(now, random),
    createdAt: now.toISOString(),
    email: shipping.email.trim(),
    items: lines.map((line) => ({
      slug: line.slug,
      name: line.product.name,
      length: line.length,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
    })),
    totals,
    discountCode: totals.discount > 0 ? discountCode : null,
    shippingMethod,
    shippingAddress: {
      fullName: shipping.fullName.trim(),
      department: shipping.department,
      city: shipping.city,
      address: shipping.address.trim(),
    },
    payment: { brand: detectCardBrand(card.number), last4: digitsOnly(card.number).slice(-4) },
    estimatedDelivery: { earliest: toIsoDay(delivery.earliest), latest: toIsoDay(delivery.latest) },
  }
}
