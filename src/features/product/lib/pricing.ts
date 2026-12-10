export const CHAIN_LENGTHS = [35, 40, 45] as const
export type ChainLength = (typeof CHAIN_LENGTHS)[number]

export const DEFAULT_LENGTH: ChainLength = 35

const SURCHARGE_PER_STEP = 3000

export const isChainLength = (value: number): value is ChainLength =>
  (CHAIN_LENGTHS as readonly number[]).includes(value)

export const lengthSurcharge = (length: ChainLength): number =>
  CHAIN_LENGTHS.indexOf(length) * SURCHARGE_PER_STEP

export const unitPrice = (product: { price: number }, length: ChainLength): number =>
  product.price + lengthSurcharge(length)
