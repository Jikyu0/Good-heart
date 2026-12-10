import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { formatCOP } from '../../../shared/lib/money'
import { CHAIN_LENGTHS, lengthSurcharge, type ChainLength } from '../lib/pricing'

interface LengthSelectorProps {
  value: ChainLength
  onChange: (length: ChainLength) => void
}

export const LengthSelector = ({ value, onChange }: LengthSelectorProps) => {
  const { t } = useTranslation()
  const id = useId()
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-semibold text-ink">{t('product.length')}</legend>
      <p id={`${id}-help`} className="mb-3 text-xs text-ink-soft">
        {t('product.lengthHelp')}
      </p>
      <div className="flex flex-wrap gap-2">
        {CHAIN_LENGTHS.map((length) => {
          const surcharge = lengthSurcharge(length)
          return (
            <label
              key={length}
              className="flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-2xl border border-ink/15 bg-white px-5 py-2 text-sm transition hover:border-blush-400 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-cream has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blush-400 has-[:focus-visible]:ring-offset-2"
            >
              <input
                type="radio"
                name={`length-${id}`}
                value={length}
                checked={value === length}
                onChange={() => onChange(length)}
                aria-labelledby={`${id}-${length}`}
                aria-describedby={surcharge ? `${id}-${length}-extra` : `${id}-help`}
                className="sr-only"
              />
              <span id={`${id}-${length}`} className="font-semibold">
                {t('product.lengthOption', { length })}
              </span>
              {surcharge > 0 && (
                <span id={`${id}-${length}-extra`} className="text-[0.7rem] opacity-80">
                  +{formatCOP(surcharge)}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
