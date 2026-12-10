import { describe, expect, it } from 'vitest'
import type { Product } from '../model'
import { applyFilters, DEFAULT_FILTERS, parseFilters, toSearchParams } from './filters'

const make = (overrides: Partial<Product>): Product => ({
  slug: 'x',
  name: { es: 'Collar', en: 'Necklace' },
  description: { es: '', en: '' },
  alt: { main: { es: '', en: '' }, detail: { es: '', en: '' } },
  materials: { es: '', en: '' },
  price: 50000,
  styles: ['cute'],
  metal: 'silver',
  badges: [],
  stock: 5,
  addedAt: '2026-01-01',
  featuredRank: 1,
  ...overrides,
})

const products: Product[] = [
  make({ slug: 'butterfly', name: { es: 'Mariposa de jardín', en: 'Garden Butterfly' }, price: 64900, styles: ['garden', 'cute'], metal: 'gold', addedAt: '2026-03-01', featuredRank: 2 }),
  make({ slug: 'heart', name: { es: 'Corazón lila', en: 'Lilac Heart' }, price: 54900, styles: ['romantic'], metal: 'silver', addedAt: '2026-05-10', featuredRank: 1 }),
  make({ slug: 'moon-dream', name: { es: 'Sueño de luna', en: 'Moon Dream' }, price: 79900, styles: ['celestial'], metal: 'gold', addedAt: '2026-06-01', featuredRank: 3 }),
]

describe('parseFilters', () => {
  it('returns defaults for empty params', () => {
    expect(parseFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS)
  })

  it('reads every supported param and drops invalid values', () => {
    const params = new URLSearchParams('q=luna&style=celestial,nope,cute&metal=gold,platinum&min=50000&max=abc&sort=price-desc')
    expect(parseFilters(params)).toEqual({
      query: 'luna',
      styles: ['celestial', 'cute'],
      metals: ['gold'],
      minPrice: 50000,
      maxPrice: null,
      sort: 'price-desc',
    })
  })

  it('falls back to featured sort for unknown sort keys', () => {
    expect(parseFilters(new URLSearchParams('sort=random')).sort).toBe('featured')
  })
})

describe('toSearchParams', () => {
  it('omits default values', () => {
    expect(toSearchParams(DEFAULT_FILTERS).toString()).toBe('')
  })

  it('round-trips through parseFilters', () => {
    const filters = { ...DEFAULT_FILTERS, query: 'heart', styles: ['romantic' as const], metals: ['silver' as const], maxPrice: 60000, sort: 'newest' as const }
    expect(parseFilters(toSearchParams(filters))).toEqual(filters)
  })
})

describe('applyFilters', () => {
  const slugs = (list: Product[]) => list.map((product) => product.slug)

  it('sorts by featured rank by default', () => {
    expect(slugs(applyFilters(products, DEFAULT_FILTERS))).toEqual(['heart', 'butterfly', 'moon-dream'])
  })

  it('filters by style', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, styles: ['garden', 'celestial'] }))).toEqual(['butterfly', 'moon-dream'])
  })

  it('filters by metal tone', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, metals: ['silver'] }))).toEqual(['heart'])
  })

  it('filters by inclusive price range', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, minPrice: 54900, maxPrice: 64900 }))).toEqual(['heart', 'butterfly'])
  })

  it('searches names in both languages, ignoring case and accents', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, query: 'CORAZON' }))).toEqual(['heart'])
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, query: 'moon' }))).toEqual(['moon-dream'])
  })

  it('searches style tags', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, query: 'celestial' }))).toEqual(['moon-dream'])
  })

  it('sorts by price ascending and descending', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, sort: 'price-asc' }))).toEqual(['heart', 'butterfly', 'moon-dream'])
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, sort: 'price-desc' }))).toEqual(['moon-dream', 'butterfly', 'heart'])
  })

  it('sorts newest first', () => {
    expect(slugs(applyFilters(products, { ...DEFAULT_FILTERS, sort: 'newest' }))).toEqual(['moon-dream', 'heart', 'butterfly'])
  })

  it('returns an empty list when nothing matches', () => {
    expect(applyFilters(products, { ...DEFAULT_FILTERS, query: 'zzz' })).toEqual([])
  })

  it('does not mutate the input array', () => {
    const copy = [...products]
    applyFilters(products, { ...DEFAULT_FILTERS, sort: 'price-desc' })
    expect(products).toEqual(copy)
  })
})
