import { normalizeText } from '../../../shared/lib/text'
import { METAL_TONES, STYLES, type MetalTone, type Product, type Style } from '../model'

export const SORT_KEYS = ['featured', 'price-asc', 'price-desc', 'newest'] as const
export type SortKey = (typeof SORT_KEYS)[number]

export interface CatalogFilters {
  query: string
  styles: Style[]
  metals: MetalTone[]
  minPrice: number | null
  maxPrice: number | null
  sort: SortKey
}

export const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  styles: [],
  metals: [],
  minPrice: null,
  maxPrice: null,
  sort: 'featured',
}

const pickList = <T extends string>(raw: string | null, allowed: readonly T[]): T[] =>
  (raw ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter((value): value is T => (allowed as readonly string[]).includes(value))

const parsePrice = (raw: string | null): number | null => {
  if (raw === null || raw.trim() === '') return null
  const value = Number(raw)
  return Number.isFinite(value) && value >= 0 ? value : null
}

export const parseFilters = (params: URLSearchParams): CatalogFilters => {
  const sort = params.get('sort')
  return {
    query: params.get('q')?.trim() ?? '',
    styles: pickList(params.get('style'), STYLES),
    metals: pickList(params.get('metal'), METAL_TONES),
    minPrice: parsePrice(params.get('min')),
    maxPrice: parsePrice(params.get('max')),
    sort: (SORT_KEYS as readonly string[]).includes(sort ?? '') ? (sort as SortKey) : 'featured',
  }
}

export const toSearchParams = (filters: CatalogFilters): URLSearchParams => {
  const params = new URLSearchParams()
  if (filters.query.trim()) params.set('q', filters.query.trim())
  if (filters.styles.length) params.set('style', filters.styles.join(','))
  if (filters.metals.length) params.set('metal', filters.metals.join(','))
  if (filters.minPrice !== null) params.set('min', String(filters.minPrice))
  if (filters.maxPrice !== null) params.set('max', String(filters.maxPrice))
  if (filters.sort !== 'featured') params.set('sort', filters.sort)
  return params
}

const searchableText = (product: Product): string =>
  normalizeText(
    [product.name.es, product.name.en, product.description.es, product.description.en, ...product.styles, product.metal].join(' '),
  )

const matchesQuery = (product: Product, query: string): boolean => {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const haystack = searchableText(product)
  return terms.every((term) => haystack.includes(term))
}

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  featured: (a, b) => a.featuredRank - b.featuredRank,
  'price-asc': (a, b) => a.price - b.price || a.featuredRank - b.featuredRank,
  'price-desc': (a, b) => b.price - a.price || a.featuredRank - b.featuredRank,
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
}

export const applyFilters = (products: readonly Product[], filters: CatalogFilters): Product[] =>
  products
    .filter((product) => matchesQuery(product, filters.query))
    .filter((product) => filters.styles.length === 0 || product.styles.some((style) => filters.styles.includes(style)))
    .filter((product) => filters.metals.length === 0 || filters.metals.includes(product.metal))
    .filter((product) => filters.minPrice === null || product.price >= filters.minPrice)
    .filter((product) => filters.maxPrice === null || product.price <= filters.maxPrice)
    .sort(comparators[filters.sort])

export const countActiveFilters = (filters: CatalogFilters): number =>
  filters.styles.length + filters.metals.length + (filters.minPrice !== null || filters.maxPrice !== null ? 1 : 0)
