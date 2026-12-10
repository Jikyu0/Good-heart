import { describe, expect, it } from 'vitest'
import { getProduct, getRelatedProducts, products } from './products'

describe('product catalog', () => {
  it('contains the ten necklaces with unique slugs', () => {
    expect(products).toHaveLength(10)
    expect(new Set(products.map((product) => product.slug)).size).toBe(10)
  })

  it('has bilingual copy and alt text for every product', () => {
    for (const product of products) {
      for (const field of [product.name, product.description, product.alt.main, product.alt.detail, product.materials]) {
        expect(field.es.length).toBeGreaterThan(0)
        expect(field.en.length).toBeGreaterThan(0)
      }
    }
  })

  it('finds products by slug', () => {
    expect(getProduct('heart')?.slug).toBe('heart')
    expect(getProduct('missing')).toBeUndefined()
  })

  it('returns related products sharing a style, excluding the product itself', () => {
    const related = getRelatedProducts('moon-dream', 3)
    expect(related.length).toBeGreaterThan(0)
    expect(related.length).toBeLessThanOrEqual(3)
    expect(related.map((product) => product.slug)).not.toContain('moon-dream')
  })
})
