import { isBlank, isValidEmail } from '../../../shared/lib/validation'
import { COLOMBIA_LOCATIONS } from '../data/colombia'

export interface ShippingFormValues {
  fullName: string
  email: string
  phone: string
  department: string
  city: string
  address: string
  notes: string
}

export type ShippingFormErrors = Partial<Record<keyof ShippingFormValues, 'required' | 'invalid' | 'tooShort'>>

export const EMPTY_SHIPPING_FORM: ShippingFormValues = {
  fullName: '',
  email: '',
  phone: '',
  department: '',
  city: '',
  address: '',
  notes: '',
}

/** Colombian mobile numbers: 10 digits starting with 3, optional +57 prefix. */
const isColombianMobile = (value: string): boolean => /^(\+?57)?3\d{9}$/.test(value.replace(/[\s()-]/g, ''))

export const validateShippingForm = (values: ShippingFormValues): ShippingFormErrors => {
  const errors: ShippingFormErrors = {}
  if (isBlank(values.fullName)) errors.fullName = 'required'

  if (isBlank(values.email)) errors.email = 'required'
  else if (!isValidEmail(values.email)) errors.email = 'invalid'

  if (isBlank(values.phone)) errors.phone = 'required'
  else if (!isColombianMobile(values.phone)) errors.phone = 'invalid'

  const cities = COLOMBIA_LOCATIONS[values.department]
  if (isBlank(values.department)) errors.department = 'required'
  else if (!cities) errors.department = 'invalid'

  if (isBlank(values.city)) errors.city = 'required'
  else if (cities && !cities.includes(values.city)) errors.city = 'invalid'

  if (isBlank(values.address)) errors.address = 'required'
  else if (values.address.trim().length < 8) errors.address = 'tooShort'

  return errors
}
