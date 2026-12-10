import { useTranslation } from 'react-i18next'
import { cn } from '../../../shared/lib/cn'
import { formatCOP } from '../../../shared/lib/money'
import { FREE_SHIPPING_THRESHOLD, type Totals } from '../lib/totals'

interface OrderSummaryProps {
  totals: Totals
  discountCode: string | null
  shippingLabel?: string
  showFreeShippingProgress?: boolean
  className?: string
}

export const FreeShippingProgress = ({ remaining }: { remaining: number }) => {
  const { t } = useTranslation()
  const progress = Math.min(100, Math.round(((FREE_SHIPPING_THRESHOLD - remaining) / FREE_SHIPPING_THRESHOLD) * 100))
  return (
    <div className="rounded-2xl bg-blush-50 p-3">
      <p className="text-xs font-semibold text-blush-700">
        {remaining > 0 ? t('cart.freeShippingProgress', { amount: formatCOP(remaining) }) : t('cart.freeShippingUnlocked')}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-blush-400 to-lilac-500 transition-[width] duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export const OrderSummary = ({ totals, discountCode, shippingLabel, showFreeShippingProgress = false, className }: OrderSummaryProps) => {
  const { t } = useTranslation()
  const row = 'flex items-center justify-between gap-4'
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {showFreeShippingProgress && totals.subtotal > 0 && <FreeShippingProgress remaining={totals.freeShippingRemaining} />}
      <dl className="flex flex-col gap-2 text-sm">
        <div className={row}>
          <dt className="text-ink-soft">{t('cart.subtotal')}</dt>
          <dd data-testid="summary-subtotal" className="font-semibold">
            {formatCOP(totals.subtotal)}
          </dd>
        </div>
        {discountCode && totals.discount > 0 && (
          <div className={row}>
            <dt className="text-ink-soft">{t('cart.discount', { code: discountCode })}</dt>
            <dd data-testid="summary-discount" className="font-semibold text-blush-700">
              −{formatCOP(totals.discount)}
            </dd>
          </div>
        )}
        <div className={row}>
          <dt className="text-ink-soft">{shippingLabel ?? t('cart.shipping')}</dt>
          <dd data-testid="summary-shipping" className="font-semibold">
            {totals.shipping === 0 ? t('cart.shippingFree') : formatCOP(totals.shipping)}
          </dd>
        </div>
        <div className={cn(row, 'mt-1 border-t border-ink/10 pt-3 text-base')}>
          <dt className="font-semibold">{t('cart.total')}</dt>
          <dd data-testid="summary-total" className="font-display text-2xl">
            {formatCOP(totals.total)}
          </dd>
        </div>
      </dl>
    </div>
  )
}
