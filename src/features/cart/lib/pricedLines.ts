import { getProduct } from '../../catalog/data/products'
import type { Product } from '../../catalog/model'
import { unitPrice } from '../../product/lib/pricing'
import { lineId, type CartLine } from './cartLines'

export interface PricedLine extends CartLine {
  id: string
  product: Product
  unitPrice: number
  lineTotal: number
}

/** Resolves cart lines against the catalog, dropping lines for products that no longer exist. */
export const priceLines = (lines: readonly CartLine[]): PricedLine[] =>
  lines.flatMap((line) => {
    const product = getProduct(line.slug)
    if (!product) return []
    const price = unitPrice(product, line.length)
    return [{ ...line, id: lineId(line.slug, line.length), product, unitPrice: price, lineTotal: price * line.quantity }]
  })

export const subtotalOf = (lines: readonly CartLine[]): number =>
  priceLines(lines).reduce((sum, line) => sum + line.lineTotal, 0)
