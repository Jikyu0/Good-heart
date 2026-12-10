import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../shared/ui/Button'
import { SelectField, TextAreaField, TextField } from '../../../shared/ui/Field'
import { COLOMBIA_LOCATIONS, DEPARTMENTS } from '../data/colombia'
import { validateShippingForm, type ShippingFormErrors, type ShippingFormValues } from '../lib/shippingForm'
import { ErrorSummary } from './ErrorSummary'

const errorKey: Record<keyof ShippingFormValues, Partial<Record<string, string>>> = {
  fullName: {},
  email: { invalid: 'email' },
  phone: { invalid: 'phone' },
  department: { invalid: 'department' },
  city: { invalid: 'city' },
  address: { tooShort: 'addressShort' },
  notes: {},
}

interface ShippingStepProps {
  values: ShippingFormValues
  onChange: (values: ShippingFormValues) => void
  onSubmit: () => void
}

export const ShippingStep = ({ values, onChange, onSubmit }: ShippingStepProps) => {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)
  const errors: ShippingFormErrors = submitted ? validateShippingForm(values) : {}
  const message = (field: keyof ShippingFormValues) => {
    const error = errors[field]
    if (!error) return undefined
    return t(`checkout.errors.${errorKey[field][error] ?? 'required'}`)
  }
  const set = (field: keyof ShippingFormValues) => (value: string) => onChange({ ...values, [field]: value })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (Object.keys(validateShippingForm(values)).length === 0) onSubmit()
  }

  const cities = COLOMBIA_LOCATIONS[values.department] ?? []

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <ErrorSummary count={Object.keys(errors).length} />
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 font-display text-2xl">{t('checkout.contact')}</legend>
        <TextField label={t('checkout.fields.fullName')} autoComplete="name" value={values.fullName} onChange={(e) => set('fullName')(e.target.value)} error={message('fullName')} className="sm:col-span-2" />
        <TextField label={t('checkout.fields.email')} type="email" inputMode="email" autoComplete="email" value={values.email} onChange={(e) => set('email')(e.target.value)} error={message('email')} />
        <TextField
          label={t('checkout.fields.phone')}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="300 000 0000"
          value={values.phone}
          onChange={(e) => set('phone')(e.target.value)}
          error={message('phone')}
          hint={t('checkout.fields.phoneHint')}
        />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 font-display text-2xl">{t('checkout.address')}</legend>
        <SelectField
          label={t('checkout.fields.department')}
          autoComplete="address-level1"
          value={values.department}
          onChange={(e) => onChange({ ...values, department: e.target.value, city: '' })}
          error={message('department')}
        >
          <option value="">{t('checkout.fields.selectDepartment')}</option>
          {DEPARTMENTS.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </SelectField>
        <SelectField
          label={t('checkout.fields.city')}
          autoComplete="address-level2"
          value={values.city}
          onChange={(e) => set('city')(e.target.value)}
          error={message('city')}
          disabled={cities.length === 0}
        >
          <option value="">{t('checkout.fields.selectCity')}</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </SelectField>
        <TextField
          label={t('checkout.fields.address')}
          autoComplete="street-address"
          value={values.address}
          onChange={(e) => set('address')(e.target.value)}
          error={message('address')}
          hint={t('checkout.fields.addressHint')}
          className="sm:col-span-2"
        />
        <TextAreaField
          label={t('checkout.fields.notes')}
          optionalLabel={t('common.optional')}
          value={values.notes}
          onChange={(e) => set('notes')(e.target.value)}
          rows={2}
          className="sm:col-span-2"
        />
      </fieldset>

      <Button type="submit" size="lg" className="self-stretch sm:self-end">
        {t('checkout.continue')}
      </Button>
    </form>
  )
}
