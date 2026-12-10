import { describe, expect, it } from 'vitest'
import { addLine, lineId, quantityForProduct, removeLine, updateLineQuantity, type CartLine } from './cartLines'

const line = (slug: string, length: CartLine['length'], quantity: number): CartLine => ({ slug, length, quantity })

describe('cart lines', () => {
  it('builds a stable id from slug and length', () => {
    expect(lineId('heart', 40)).toBe('heart:40')
  })

  it('adds a new line', () => {
    const result = addLine([], line('heart', 40, 2), 5)
    expect(result.lines).toEqual([line('heart', 40, 2)])
    expect(result.added).toBe(2)
  })

  it('merges quantities for the same product and length', () => {
    const result = addLine([line('heart', 40, 1)], line('heart', 40, 2), 5)
    expect(result.lines).toEqual([line('heart', 40, 3)])
  })

  it('keeps different lengths as separate lines', () => {
    const result = addLine([line('heart', 40, 1)], line('heart', 45, 1), 5)
    expect(result.lines).toHaveLength(2)
  })

  it('never exceeds stock across all lengths of a product', () => {
    const result = addLine([line('heart', 40, 3)], line('heart', 45, 5), 4)
    expect(result.lines).toEqual([line('heart', 40, 3), line('heart', 45, 1)])
    expect(result.added).toBe(1)
  })

  it('adds nothing when stock is exhausted', () => {
    const start = [line('heart', 40, 4)]
    const result = addLine(start, line('heart', 40, 1), 4)
    expect(result.lines).toEqual(start)
    expect(result.added).toBe(0)
  })

  it('updates a quantity within stock limits', () => {
    const lines = [line('heart', 40, 1), line('heart', 35, 2)]
    expect(updateLineQuantity(lines, 'heart:40', 10, 5)).toEqual([line('heart', 40, 3), line('heart', 35, 2)])
  })

  it('removes a line when quantity drops below one', () => {
    expect(updateLineQuantity([line('heart', 40, 1)], 'heart:40', 0, 5)).toEqual([])
  })

  it('removes a line by id', () => {
    expect(removeLine([line('heart', 40, 1), line('cherry', 40, 1)], 'heart:40')).toEqual([line('cherry', 40, 1)])
  })

  it('sums the quantity of a product across lengths', () => {
    expect(quantityForProduct([line('heart', 40, 1), line('heart', 45, 2), line('cherry', 40, 1)], 'heart')).toBe(3)
  })
})
