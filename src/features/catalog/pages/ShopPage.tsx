import { Search, SlidersHorizontal } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { Button } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { PageHeader } from '../../../shared/ui/PageHeader'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ProductCard } from '../components/ProductCard'
import { FilterPanel } from '../components/FilterPanel'
import { products } from '../data/products'
import { applyFilters, countActiveFilters, DEFAULT_FILTERS, parseFilters, SORT_KEYS, toSearchParams, type CatalogFilters, type SortKey } from '../lib/filters'

const ShopPage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.shop.title'), t('meta.shop.description'))
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  const results = useMemo(() => applyFilters(products, filters), [filters])
  const [filtersOpen, setFiltersOpen] = useState(false)
  const panelId = useId()

  // Keep the raw input (with spaces mid-typing) locally; sync when the URL changes elsewhere.
  const [draftQuery, setDraftQuery] = useState(filters.query)
  const [syncedQuery, setSyncedQuery] = useState(filters.query)
  if (filters.query !== syncedQuery) {
    setSyncedQuery(filters.query)
    if (draftQuery.trim() !== filters.query) setDraftQuery(filters.query)
  }

  const update = (next: CatalogFilters, replace = false) => setSearchParams(toSearchParams(next), { replace })
  const clear = () => {
    setDraftQuery('')
    update(DEFAULT_FILTERS)
  }
  const hasActiveFilters = countActiveFilters(filters) > 0 || filters.query !== ''

  return (
    <>
      <PageHeader eyebrow={t('shop.eyebrow')} title={t('shop.title')} intro={t('shop.intro')} />

      <div className="container-page py-8 sm:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="shop-search" className="text-sm font-semibold">
              {t('shop.searchLabel')}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
              <input
                id="shop-search"
                type="search"
                value={draftQuery}
                placeholder={t('shop.searchPlaceholder')}
                onChange={(event) => {
                  setDraftQuery(event.target.value)
                  update({ ...filters, query: event.target.value }, true)
                }}
                className="min-h-12 w-full rounded-full border border-ink/15 bg-white pr-4 pl-11 text-base shadow-[inset_0_1px_2px_rgb(43_24_48/0.05)] focus:border-blush-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-300 sm:text-sm"
              />
            </div>
          </div>
          <div className="flex w-full items-end gap-3 sm:w-auto">
            <Button
              variant="secondary"
              className="flex-1 sm:flex-none lg:hidden"
              aria-expanded={filtersOpen}
              aria-controls={panelId}
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              {filtersOpen ? t('shop.hideFilters') : t('shop.showFilters')}
              {countActiveFilters(filters) > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-blush-600 text-[0.65rem] text-white">{countActiveFilters(filters)}</span>
              )}
            </Button>
            <div className="flex flex-1 flex-col gap-1.5 sm:flex-none">
              <label htmlFor="shop-sort" className="text-sm font-semibold">
                {t('shop.sort')}
              </label>
              <select
                id="shop-sort"
                value={filters.sort}
                onChange={(event) => update({ ...filters, sort: event.target.value as SortKey })}
                className="min-h-12 rounded-full border border-ink/15 bg-white px-4 text-base focus:border-blush-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-300 sm:text-sm"
              >
                {SORT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`shop.sortOptions.${key}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside id={panelId} aria-label={t('shop.filters')} className={filtersOpen ? 'block' : 'hidden lg:block'}>
            <h2 className="sr-only">{t('shop.filters')}</h2>
            <FilterPanel filters={filters} onChange={(next) => update(next)} onClear={clear} hasActiveFilters={hasActiveFilters} />
          </aside>

          <section aria-labelledby="results-heading">
            <h2 id="results-heading" className="sr-only">
              {t('shop.title')}
            </h2>
            <p className="mb-5 text-sm font-semibold text-ink-soft" aria-live="polite">
              {t('shop.results', { count: results.length })}
            </p>
            {results.length === 0 ? (
              <EmptyState
                title={t('shop.emptyTitle')}
                body={t('shop.emptyBody')}
                headingLevel="h3"
                action={
                  <Button variant="primary" onClick={clear}>
                    {t('shop.clear')}
                  </Button>
                }
              />
            ) : (
              <ul aria-label={t('shop.listLabel')} className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
                {results.map((product, index) => (
                  <li key={product.slug}>
                    <ProductCard product={product} priority={index < 2} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  )
}

export default ShopPage
