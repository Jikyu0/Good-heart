import { useTranslation } from 'react-i18next'
import { formatCOP } from '../../../shared/lib/money'
import type { CatalogFilters } from '../lib/filters'
import { findPriceRange, PRICE_RANGES, type PriceRange } from '../lib/priceRanges'
import { METAL_TONES, STYLES, type MetalTone, type Style } from '../model'

interface FilterPanelProps {
  filters: CatalogFilters
  onChange: (next: CatalogFilters) => void
  onClear: () => void
  hasActiveFilters: boolean
}

const toggle = <T,>(list: T[], value: T): T[] => (list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value])

const legendClasses = 'mb-3 text-xs font-bold tracking-[0.18em] text-ink uppercase'
const optionClasses =
  'flex min-h-10 cursor-pointer items-center gap-3 rounded-xl px-2 text-sm text-ink transition hover:bg-blush-50 has-[:checked]:font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blush-400'
const inputClasses = 'size-4 accent-blush-600'

export const FilterPanel = ({ filters, onChange, onClear, hasActiveFilters }: FilterPanelProps) => {
  const { t } = useTranslation()
  const activeRange = findPriceRange(filters.minPrice, filters.maxPrice)

  const rangeLabel = (range: PriceRange) => {
    const min = range.display.min !== undefined ? formatCOP(range.display.min) : ''
    const max = range.display.max !== undefined ? formatCOP(range.display.max) : ''
    if (range.id === 'under') return t('shop.priceUnder', { max })
    if (range.id === 'over') return t('shop.priceOver', { min })
    return t('shop.priceBetween', { min, max })
  }

  return (
    <div className="flex flex-col gap-7">
      <fieldset>
        <legend className={legendClasses}>{t('shop.style')}</legend>
        {STYLES.map((style: Style) => (
          <label key={style} className={optionClasses}>
            <input
              type="checkbox"
              className={inputClasses}
              checked={filters.styles.includes(style)}
              onChange={() => onChange({ ...filters, styles: toggle(filters.styles, style) })}
            />
            {t(`styles.${style}`)}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={legendClasses}>{t('shop.metal')}</legend>
        {METAL_TONES.map((metal: MetalTone) => (
          <label key={metal} className={optionClasses}>
            <input
              type="checkbox"
              className={inputClasses}
              checked={filters.metals.includes(metal)}
              onChange={() => onChange({ ...filters, metals: toggle(filters.metals, metal) })}
            />
            {t(`metals.${metal}`)}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={legendClasses}>{t('shop.price')}</legend>
        <label className={optionClasses}>
          <input
            type="radio"
            name="price-range"
            className={inputClasses}
            checked={filters.minPrice === null && filters.maxPrice === null}
            onChange={() => onChange({ ...filters, minPrice: null, maxPrice: null })}
          />
          {t('shop.priceAny')}
        </label>
        {PRICE_RANGES.map((range) => (
          <label key={range.id} className={optionClasses}>
            <input
              type="radio"
              name="price-range"
              className={inputClasses}
              checked={activeRange?.id === range.id}
              onChange={() => onChange({ ...filters, minPrice: range.min, maxPrice: range.max })}
            />
            {rangeLabel(range)}
          </label>
        ))}
      </fieldset>

      {hasActiveFilters && (
        <button type="button" onClick={onClear} className="self-start text-sm font-semibold text-blush-700 underline underline-offset-4 hover:text-ink">
          {t('shop.clear')}
        </button>
      )}
    </div>
  )
}
