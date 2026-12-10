import { CreditCard, Lock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../shared/ui/Button'
import { TextField } from '../../../shared/ui/Field'
import { CARD_BRAND_NAMES, detectCardBrand, digitsOnly, formatCardNumber, formatExpiry, validateCardForm, type CardFormErrors, type CardFormValues } from '../lib/card'
import { ErrorSummary } from './ErrorSummary'

const numberErrors: Record<string, string> = { required: 'required', invalid: 'cardInvalid', unsupported: 'cardUnsupported' }
const expiryErrors: Record<string, string> = { required: 'required', format: 'expiryFormat', expired: 'expiryExpired' }

interface PaymentStepProps {
  values: CardFormValues
  onChange: (values: CardFormValues) => void
  onBack: () => void
  onSubmit: () => void
  totalLabel: string
  processing: boolean
}

export const PaymentStep = ({ values, onChange, onBack, onSubmit, totalLabel, processing }: PaymentStepProps) => {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)
  const brand = detectCardBrand(values.number)
  const errors: CardFormErrors = submitted ? validateCardForm(values, new Date()) : {}

  const message = (field: keyof CardFormValues) => {
    const error = errors[field]
    if (!error) return undefined
    if (field === 'number') return t(`checkout.errors.${numberErrors[error]}`)
    if (field === 'expiry') return t(`checkout.errors.${expiryErrors[error]}`)
    if (field === 'cvc' && error === 'invalid') return t('checkout.errors.cvcInvalid', { length: brand === 'amex' ? 4 : 3 })
    return t('checkout.errors.required')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (Object.keys(validateCardForm(values, new Date())).length === 0) onSubmit()
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <ErrorSummary count={Object.keys(errors).length} />
      <fieldset className="grid gap-4 rounded-[1.75rem] bg-white p-5 shadow-soft ring-1 ring-ink/5 sm:grid-cols-2 sm:p-6">
        <legend className="sr-only">{t('checkout.payment.title')}</legend>
        <div className="flex items-center justify-between sm:col-span-2">
          <p className="flex items-center gap-2 font-display text-2xl" aria-hidden="true">
            <CreditCard className="size-5 text-blush-600" />
            {t('checkout.payment.title')}
          </p>
          <p className="min-h-5 text-xs font-semibold text-lilac-700" aria-live="polite">
            {brand !== 'unknown' ? t('checkout.payment.brandDetected', { brand: CARD_BRAND_NAMES[brand] }) : ''}
          </p>
        </div>
        <TextField
          label={t('checkout.payment.number')}
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="4242 4242 4242 4242"
          value={values.number}
          onChange={(e) => onChange({ ...values, number: formatCardNumber(e.target.value) })}
          error={message('number')}
          className="sm:col-span-2"
        />
        <TextField
          label={t('checkout.payment.name')}
          autoComplete="cc-name"
          value={values.name}
          onChange={(e) => onChange({ ...values, name: e.target.value })}
          error={message('name')}
          className="sm:col-span-2"
        />
        <TextField
          label={t('checkout.payment.expiry')}
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM/AA"
          value={values.expiry}
          onChange={(e) => onChange({ ...values, expiry: formatExpiry(e.target.value) })}
          error={message('expiry')}
        />
        <TextField
          label={t('checkout.payment.cvc')}
          inputMode="numeric"
          autoComplete="cc-csc"
          maxLength={4}
          value={values.cvc}
          onChange={(e) => onChange({ ...values, cvc: digitsOnly(e.target.value).slice(0, 4) })}
          error={message('cvc')}
          hint={t('checkout.payment.cvcHint', { amex: 4 })}
        />
        <p className="flex items-start gap-2 text-xs text-ink-soft sm:col-span-2">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {t('checkout.payment.secure')}
        </p>
      </fieldset>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="secondary" size="lg" onClick={onBack} disabled={processing}>
          {t('checkout.back')}
        </Button>
        <Button type="submit" size="lg" disabled={processing} aria-busy={processing}>
          <Lock className="size-4" aria-hidden="true" />
          {processing ? t('checkout.payment.processing') : t('checkout.payment.placeOrder', { total: totalLabel })}
        </Button>
      </div>
    </form>
  )
}
