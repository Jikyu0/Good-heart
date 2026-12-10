export type Locale = 'es' | 'en'

export type Localized = Record<Locale, string>

export const STYLES = ['romantic', 'cute', 'celestial', 'garden', 'sweet'] as const
export type Style = (typeof STYLES)[number]

export const METAL_TONES = ['gold', 'silver'] as const
export type MetalTone = (typeof METAL_TONES)[number]

export type Badge = 'new' | 'bestseller'

export interface Product {
  slug: string
  name: Localized
  description: Localized
  alt: { main: Localized; detail: Localized }
  materials: Localized
  /** Base price in whole COP for the shortest chain length. */
  price: number
  styles: Style[]
  metal: MetalTone
  badges: Badge[]
  stock: number
  /** ISO date used for the "newest" sort. */
  addedAt: string
  /** Lower ranks appear first in the "featured" sort. */
  featuredRank: number
}
