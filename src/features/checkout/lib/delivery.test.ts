import { describe, expect, it } from 'vitest'
import { addBusinessDays, estimateDelivery } from './delivery'

describe('addBusinessDays', () => {
  it('skips weekends', () => {
    // Friday 11 Dec 2026 + 1 business day = Monday 14 Dec 2026
    const result = addBusinessDays(new Date(2026, 11, 11), 1)
    expect(result.getDate()).toBe(14)
  })

  it('counts weekdays only', () => {
    // Wednesday 9 Dec 2026 + 5 business days = Wednesday 16 Dec 2026
    expect(addBusinessDays(new Date(2026, 11, 9), 5).getDate()).toBe(16)
  })
})

describe('estimateDelivery', () => {
  it('returns the standard window', () => {
    const { earliest, latest } = estimateDelivery('standard', new Date(2026, 11, 9))
    expect(earliest.getDate()).toBe(14)
    expect(latest.getDate()).toBe(16)
  })

  it('returns the express window', () => {
    const { earliest, latest } = estimateDelivery('express', new Date(2026, 11, 9))
    expect(earliest.getDate()).toBe(10)
    expect(latest.getDate()).toBe(11)
  })
})
