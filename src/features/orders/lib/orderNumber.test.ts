import { describe, expect, it } from 'vitest'
import { createOrderNumber } from './orderNumber'

describe('createOrderNumber', () => {
  it('combines a date stamp with a random suffix', () => {
    expect(createOrderNumber(new Date(2026, 11, 9), () => 0.5)).toMatch(/^GH-261209-[A-Z0-9]{4}$/)
  })

  it('is deterministic for the same inputs', () => {
    const date = new Date(2026, 0, 2)
    expect(createOrderNumber(date, () => 0.1)).toBe(createOrderNumber(date, () => 0.1))
  })
})
