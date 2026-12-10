import { describe, expect, it } from 'vitest'
import { CHAIN_LENGTHS, DEFAULT_LENGTH, isChainLength, lengthSurcharge, unitPrice } from './pricing'

describe('chain length pricing', () => {
  it('offers 35, 40 and 45 cm with 35 cm (choker) as default', () => {
    expect(CHAIN_LENGTHS).toEqual([35, 40, 45])
    expect(DEFAULT_LENGTH).toBe(35)
  })

  it('adds a small surcharge for longer chains', () => {
    expect(lengthSurcharge(35)).toBe(0)
    expect(lengthSurcharge(40)).toBe(3000)
    expect(lengthSurcharge(45)).toBe(6000)
  })

  it('computes the unit price from base price and length', () => {
    expect(unitPrice({ price: 59900 }, 45)).toBe(65900)
  })

  it('validates lengths', () => {
    expect(isChainLength(40)).toBe(true)
    expect(isChainLength(50)).toBe(false)
  })
})
