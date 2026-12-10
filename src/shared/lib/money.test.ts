import { describe, expect, it } from 'vitest'
import { formatCOP } from './money'

const normalize = (value: string) => value.replace(/\s/g, ' ')

describe('formatCOP', () => {
  it('formats whole pesos with es-CO thousand separators and no decimals', () => {
    expect(normalize(formatCOP(59900))).toBe('$ 59.900')
  })

  it('formats large totals', () => {
    expect(normalize(formatCOP(1234500))).toBe('$ 1.234.500')
  })

  it('formats zero', () => {
    expect(normalize(formatCOP(0))).toBe('$ 0')
  })
})
