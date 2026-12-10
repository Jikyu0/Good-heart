import { Tag, X } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAnnouncer } from '../../../shared/lib/announcer'
import { formatCOP } from '../../../shared/lib/money'
import { DISCOUNT_CODES } from '../lib/totals'
import { useCartStore } from '../store/cartStore'

export const DiscountForm = () => {
  const { t } = useTranslation()
  const id = useId()
  const discountCode = useCartStore((state) => state.discountCode)
  const applyDiscount = useCartStore((state) => state.applyDiscount)
  const removeDiscount = useCartStore((state) => state.removeDiscount)
  const announce = useAnnouncer((state) => state.announce)
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const result = applyDiscount(code)
    if (result.ok) {
      setError(null)
      setCode('')
      announce(t('cart.discountApplied', { code: result.code }))
    } else {
      setError(t(`cart.discountErrors.${result.reason}`, { amount: formatCOP(DISCOUNT_CODES.SPARKLE15.minSubtotal) }))
    }
  }

  if (discountCode) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-lilac-100 px-4 py-3 text-sm text-lilac-700">
        <p className="flex items-center gap-2 font-semibold" role="status">
          <Tag className="size-4" aria-hidden="true" />
          {t('cart.discountApplied', { code: discountCode })}
        </p>
        <button
          type="button"
          onClick={() => {
            removeDiscount()
            announce(t('cart.discountRemoved'))
          }}
          aria-label={t('cart.removeDiscount')}
          className="grid size-9 place-items-center rounded-full hover:bg-white/70"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {t('cart.discountLabel')}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={t('cart.discountPlaceholder')}
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-msg`}
          className="min-h-11 min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-4 text-base uppercase placeholder:normal-case focus:border-blush-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-300 sm:text-sm"
        />
        <button type="submit" className="min-h-11 rounded-full bg-ink px-5 text-sm font-semibold text-cream transition hover:bg-blush-700">
          {t('cart.applyDiscount')}
        </button>
      </div>
      <p id={`${id}-msg`} className={error ? 'text-xs font-semibold text-blush-700' : 'text-xs text-ink-soft'}>
        {error ?? t('cart.discountHint', { amount: formatCOP(DISCOUNT_CODES.SPARKLE15.minSubtotal) })}
      </p>
    </form>
  )
}
