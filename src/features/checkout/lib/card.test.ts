import { describe, expect, it } from 'vitest'
import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
  luhnCheck,
  validateCardForm,
  validateCardNumber,
  validateCvc,
  validateExpiry,
} from './card'

const now = new Date(2026, 11, 9)

describe('luhnCheck', () => {
  it('accepts valid test numbers', () => {
    expect(luhnCheck('4242424242424242')).toBe(true)
    expect(luhnCheck('5555555555554444')).toBe(true)
    expect(luhnCheck('378282246310005')).toBe(true)
  })

  it('rejects numbers with a wrong check digit', () => {
    expect(luhnCheck('4242424242424241')).toBe(false)
  })

  it('rejects non-digit input', () => {
    expect(luhnCheck('4242abcd42424242')).toBe(false)
    expect(luhnCheck('')).toBe(false)
  })
})

describe('detectCardBrand', () => {
  it.each([
    ['4242 4242', 'visa'],
    ['5555 5555', 'mastercard'],
    ['2221 0000', 'mastercard'],
    ['3782 822463', 'amex'],
    ['3400', 'amex'],
    ['6011 1111', 'unknown'],
    ['', 'unknown'],
  ])('detects %s as %s', (input, brand) => {
    expect(detectCardBrand(input)).toBe(brand)
  })
})

describe('formatCardNumber', () => {
  it('groups digits in fours and strips other characters', () => {
    expect(formatCardNumber('4242-4242 4242x4242')).toBe('4242 4242 4242 4242')
  })

  it('groups amex as 4-6-5 and caps its length at 15', () => {
    expect(formatCardNumber('3782822463100059999')).toBe('3782 822463 10005')
  })

  it('caps other brands at 16 digits', () => {
    expect(formatCardNumber('42424242424242429999')).toBe('4242 4242 4242 4242')
  })
})

describe('formatExpiry', () => {
  it('inserts the slash after the month', () => {
    expect(formatExpiry('1228')).toBe('12/28')
    expect(formatExpiry('1')).toBe('1')
    expect(formatExpiry('12/2')).toBe('12/2')
  })
})

describe('validateCardNumber', () => {
  it('requires a value', () => {
    expect(validateCardNumber('')).toBe('required')
  })

  it('accepts a valid visa', () => {
    expect(validateCardNumber('4242 4242 4242 4242')).toBeNull()
  })

  it('rejects wrong lengths and failed Luhn checks', () => {
    expect(validateCardNumber('4242 4242')).toBe('invalid')
    expect(validateCardNumber('4242 4242 4242 4241')).toBe('invalid')
  })

  it('rejects unsupported brands', () => {
    expect(validateCardNumber('6011 1111 1111 1117')).toBe('unsupported')
  })
})

describe('validateExpiry', () => {
  it('requires a value', () => {
    expect(validateExpiry('', now)).toBe('required')
  })

  it('rejects malformed values', () => {
    expect(validateExpiry('13/27', now)).toBe('format')
    expect(validateExpiry('1/2', now)).toBe('format')
  })

  it('rejects past months', () => {
    expect(validateExpiry('11/26', now)).toBe('expired')
  })

  it('accepts the current month and future dates', () => {
    expect(validateExpiry('12/26', now)).toBeNull()
    expect(validateExpiry('01/30', now)).toBeNull()
  })
})

describe('validateCvc', () => {
  it('requires 3 digits for visa/mastercard and 4 for amex', () => {
    expect(validateCvc('', 'visa')).toBe('required')
    expect(validateCvc('123', 'visa')).toBeNull()
    expect(validateCvc('1234', 'visa')).toBe('invalid')
    expect(validateCvc('123', 'amex')).toBe('invalid')
    expect(validateCvc('1234', 'amex')).toBeNull()
    expect(validateCvc('12a', 'mastercard')).toBe('invalid')
  })
})

describe('validateCardForm', () => {
  it('returns no errors for a complete valid card', () => {
    expect(validateCardForm({ number: '4242 4242 4242 4242', name: 'Ana Pérez', expiry: '12/28', cvc: '123' }, now)).toEqual({})
  })

  it('reports every invalid field', () => {
    expect(validateCardForm({ number: '1234', name: ' ', expiry: '01/20', cvc: '1' }, now)).toEqual({
      number: 'invalid',
      name: 'required',
      expiry: 'expired',
      cvc: 'invalid',
    })
  })
})
