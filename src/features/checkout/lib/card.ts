export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'unknown'

export const CARD_BRAND_NAMES: Record<CardBrand, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  unknown: '',
}

export const digitsOnly = (value: string): string => value.replace(/\D/g, '')

export const luhnCheck = (value: string): boolean => {
  if (!/^\d+$/.test(value)) return false
  let sum = 0
  let double = false
  for (let index = value.length - 1; index >= 0; index -= 1) {
    let digit = Number(value[index])
    if (double) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    double = !double
  }
  return sum % 10 === 0
}

export const detectCardBrand = (value: string): CardBrand => {
  const digits = digitsOnly(value)
  if (/^4/.test(digits)) return 'visa'
  if (/^3[47]/.test(digits)) return 'amex'
  if (/^5[1-5]/.test(digits)) return 'mastercard'
  const prefix = Number(digits.slice(0, 4))
  if (digits.length >= 4 && prefix >= 2221 && prefix <= 2720) return 'mastercard'
  return 'unknown'
}

const VALID_LENGTHS: Record<Exclude<CardBrand, 'unknown'>, number[]> = {
  visa: [13, 16, 19],
  mastercard: [16],
  amex: [15],
}

const maxLength = (brand: CardBrand) => (brand === 'amex' ? 15 : brand === 'visa' ? 19 : 16)

export const formatCardNumber = (value: string): string => {
  const brand = detectCardBrand(value)
  const digits = digitsOnly(value).slice(0, brand === 'visa' ? 16 : maxLength(brand))
  if (brand === 'amex') {
    return [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)].filter(Boolean).join(' ')
  }
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

export const formatExpiry = (value: string): string => {
  const digits = digitsOnly(value).slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

export type CardNumberError = 'required' | 'invalid' | 'unsupported'
export type ExpiryError = 'required' | 'format' | 'expired'
export type CvcError = 'required' | 'invalid'

export const validateCardNumber = (value: string): CardNumberError | null => {
  const digits = digitsOnly(value)
  if (!digits) return 'required'
  const brand = detectCardBrand(digits)
  if (brand === 'unknown') return digits.length >= 13 && luhnCheck(digits) ? 'unsupported' : 'invalid'
  if (!VALID_LENGTHS[brand].includes(digits.length) || !luhnCheck(digits)) return 'invalid'
  return null
}

export const validateExpiry = (value: string, now: Date): ExpiryError | null => {
  if (!value.trim()) return 'required'
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return 'format'
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return 'format'
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1
  if (year < currentYear || (year === currentYear && month < currentMonth)) return 'expired'
  return null
}

export const validateCvc = (value: string, brand: CardBrand): CvcError | null => {
  if (!value) return 'required'
  const expected = brand === 'amex' ? 4 : 3
  return new RegExp(`^\\d{${expected}}$`).test(value) ? null : 'invalid'
}

export interface CardFormValues {
  number: string
  name: string
  expiry: string
  cvc: string
}

export type CardFormErrors = Partial<Record<keyof CardFormValues, string>>

export const validateCardForm = (values: CardFormValues, now: Date): CardFormErrors => {
  const errors: CardFormErrors = {}
  const number = validateCardNumber(values.number)
  if (number) errors.number = number
  if (!values.name.trim()) errors.name = 'required'
  const expiry = validateExpiry(values.expiry, now)
  if (expiry) errors.expiry = expiry
  const cvc = validateCvc(values.cvc, detectCardBrand(values.number))
  if (cvc) errors.cvc = cvc
  return errors
}
