import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../../shared/lib/cn'

export const CHECKOUT_STEPS = ['shipping', 'method', 'payment'] as const
export type CheckoutStep = (typeof CHECKOUT_STEPS)[number]

export const CheckoutProgress = ({ current }: { current: number }) => {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('checkout.progress')} className="mb-8">
      <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">{t('checkout.stepOf', { current: current + 1, total: CHECKOUT_STEPS.length })}</p>
      <ol className="grid grid-cols-3 gap-2">
        {CHECKOUT_STEPS.map((step, index) => {
          const done = index < current
          const active = index === current
          return (
            <li key={step} aria-current={active ? 'step' : undefined} className="flex flex-col gap-2">
              <span className={cn('h-1.5 rounded-full transition-colors duration-500', done || active ? 'bg-gradient-to-r from-blush-400 to-lilac-500' : 'bg-ink/10')} aria-hidden="true" />
              <span className={cn('flex items-center gap-1.5 text-xs font-semibold sm:text-sm', active ? 'text-ink' : 'text-ink-soft')}>
                {done && <Check className="size-3.5 text-blush-600" aria-hidden="true" />}
                {t(`checkout.steps.${step}`)}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
