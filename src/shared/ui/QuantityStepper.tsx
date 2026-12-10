import { Minus, Plus } from 'lucide-react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '../lib/cn'

interface QuantityStepperProps {
  value: number
  max: number
  min?: number
  onChange: (value: number) => void
  /** Accessible name of the numeric input. */
  label: string
  /** Visually show the label above the control. */
  showLabel?: boolean
  size?: 'sm' | 'md'
}

export const QuantityStepper = ({ value, max, min = 1, onChange, label, showLabel = false, size = 'md' }: QuantityStepperProps) => {
  const { t } = useTranslation()
  const id = useId()
  const clamp = (next: number) => Math.min(Math.max(next, min), Math.max(min, max))
  const button = cn(
    'grid place-items-center rounded-full text-ink transition hover:bg-blush-100 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent',
    size === 'sm' ? 'size-8' : 'size-10',
  )
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={showLabel ? 'text-sm font-semibold' : 'sr-only'}>
        {label}
      </label>
      <div className="inline-flex w-fit items-center rounded-full border border-ink/15 bg-white p-1">
        <button type="button" className={button} onClick={() => onChange(clamp(value - 1))} disabled={value <= min} aria-label={t('product.decrease')}>
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (Number.isFinite(next) && event.target.value !== '') onChange(clamp(next))
          }}
          className={cn('bg-transparent text-center font-semibold tabular-nums focus:outline-none', size === 'sm' ? 'w-8 text-sm' : 'w-10')}
        />
        <button type="button" className={button} onClick={() => onChange(clamp(value + 1))} disabled={value >= max} aria-label={t('product.increase')}>
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
