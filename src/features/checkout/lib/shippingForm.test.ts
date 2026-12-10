import { describe, expect, it } from 'vitest'
import { validateShippingForm, type ShippingFormValues } from './shippingForm'

const valid: ShippingFormValues = {
  fullName: 'Ana Pérez',
  email: 'ana@example.com',
  phone: '300 123 4567',
  department: 'Antioquia',
  city: 'Medellín',
  address: 'Calle 10 # 43-12, apto 301',
  notes: '',
}

describe('validateShippingForm', () => {
  it('accepts valid values', () => {
    expect(validateShippingForm(valid)).toEqual({})
  })

  it('requires the core fields', () => {
    const errors = validateShippingForm({ ...valid, fullName: '', email: '', phone: '', department: '', city: '', address: '' })
    expect(errors).toEqual({
      fullName: 'required',
      email: 'required',
      phone: 'required',
      department: 'required',
      city: 'required',
      address: 'required',
    })
  })

  it('validates email and Colombian mobile formats', () => {
    expect(validateShippingForm({ ...valid, email: 'ana@', phone: '123' })).toEqual({ email: 'invalid', phone: 'invalid' })
  })

  it('accepts a +57 prefix on the phone', () => {
    expect(validateShippingForm({ ...valid, phone: '+57 310 555 0000' })).toEqual({})
  })

  it('rejects a city that does not belong to the department', () => {
    expect(validateShippingForm({ ...valid, city: 'Cali' })).toEqual({ city: 'invalid' })
  })

  it('requires a reasonably complete address', () => {
    expect(validateShippingForm({ ...valid, address: 'Cra 1' })).toEqual({ address: 'tooShort' })
  })
})
