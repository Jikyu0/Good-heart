export interface PriceRange {
  id: 'under' | 'mid' | 'over'
  min: number | null
  max: number | null
  /** Rounded bounds shown in the UI. */
  display: { min?: number; max?: number }
}

export const PRICE_RANGES: PriceRange[] = [
  { id: 'under', min: null, max: 59999, display: { max: 60000 } },
  { id: 'mid', min: 60000, max: 75000, display: { min: 60000, max: 75000 } },
  { id: 'over', min: 75001, max: null, display: { min: 75000 } },
]

export const findPriceRange = (min: number | null, max: number | null): PriceRange | undefined =>
  PRICE_RANGES.find((range) => range.min === min && range.max === max)
