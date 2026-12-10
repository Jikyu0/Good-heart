import type { ChainLength } from '../../product/lib/pricing'

export interface CartLine {
  slug: string
  length: ChainLength
  quantity: number
}

export const lineId = (slug: string, length: ChainLength): string => `${slug}:${length}`

const idOf = (line: CartLine) => lineId(line.slug, line.length)

export const quantityForProduct = (lines: readonly CartLine[], slug: string): number =>
  lines.filter((line) => line.slug === slug).reduce((sum, line) => sum + line.quantity, 0)

/** Adds a line, merging with an existing one and clamping the product total to stock. */
export const addLine = (
  lines: readonly CartLine[],
  incoming: CartLine,
  stock: number,
): { lines: CartLine[]; added: number } => {
  const available = Math.max(0, stock - quantityForProduct(lines, incoming.slug))
  const added = Math.min(Math.max(0, Math.floor(incoming.quantity)), available)
  if (added === 0) return { lines: [...lines], added: 0 }

  const id = idOf(incoming)
  const exists = lines.some((line) => idOf(line) === id)
  const next = exists
    ? lines.map((line) => (idOf(line) === id ? { ...line, quantity: line.quantity + added } : line))
    : [...lines, { ...incoming, quantity: added }]
  return { lines: next, added }
}

export const removeLine = (lines: readonly CartLine[], id: string): CartLine[] =>
  lines.filter((line) => idOf(line) !== id)

/** Sets a line quantity, clamped so all lengths of the product stay within stock. */
export const updateLineQuantity = (
  lines: readonly CartLine[],
  id: string,
  quantity: number,
  stock: number,
): CartLine[] => {
  if (quantity < 1) return removeLine(lines, id)
  const target = lines.find((line) => idOf(line) === id)
  if (!target) return [...lines]
  const others = quantityForProduct(lines, target.slug) - target.quantity
  const clamped = Math.max(1, Math.min(Math.floor(quantity), stock - others))
  return lines.map((line) => (idOf(line) === id ? { ...line, quantity: clamped } : line))
}
