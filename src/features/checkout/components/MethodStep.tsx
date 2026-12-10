import { Truck, Zap } from 'lucide-react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { formatCOP } from '../../../shared/lib/money'
import { Button } from '../../../shared/ui/Button'
import { calculateTotals, SHIPPING_METHODS, type ShippingMethod } from '../../cart/lib/totals'

interface MethodStepProps {
  value: ShippingMethod
  subtotal: number
  discountCode: string | null
  onChange: (method: ShippingMethod) => void
  onBack: () => void
  onSubmit: () => void
}

const icons = { standard: Truck, express: Zap }

export const MethodStep = ({ value, subtotal, discountCode, onChange, onBack, onSubmit }: MethodStepProps) => {
  const { t } = useTranslation()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-display text-2xl">{t('checkout.steps.method')}</legend>
        {(Object.keys(SHIPPING_METHODS) as ShippingMethod[]).map((method) => {
          const Icon = icons[method]
          const price = calculateTotals({ subtotal, discountCode, shippingMethod: method }).shipping
          return (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-4 rounded-2xl border border-ink/15 bg-white p-4 transition hover:border-blush-400 has-[:checked]:border-blush-500 has-[:checked]:bg-blush-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blush-400"
            >
              <input type="radio" name="shipping-method" value={method} checked={value === method} onChange={() => onChange(method)} className="size-4 accent-blush-600" />
              <Icon className="size-5 text-blush-600" aria-hidden="true" />
              <span className="flex flex-1 flex-col">
                <span className="font-semibold">{t(`checkout.methods.${method}`)}</span>
                <span className="text-xs text-ink-soft">{t(`checkout.methods.${method}Detail`)}</span>
              </span>
              <span className="font-semibold">{price === 0 ? t('checkout.methods.free') : formatCOP(price)}</span>
            </label>
          )
        })}
      </fieldset>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="secondary" size="lg" onClick={onBack}>
          {t('checkout.back')}
        </Button>
        <Button type="submit" size="lg">
          {t('checkout.continue')}
        </Button>
      </div>
    </form>
  )
}
