import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { useAnnouncer } from '../../../shared/lib/announcer'
import { productImageUrl } from '../../../shared/lib/assets'
import { formatCOP } from '../../../shared/lib/money'
import { QuantityStepper } from '../../../shared/ui/QuantityStepper'
import { quantityForProduct } from '../lib/cartLines'
import type { PricedLine } from '../lib/pricedLines'
import { useCartStore } from '../store/cartStore'

export const CartLineItem = ({ line, onNavigate }: { line: PricedLine; onNavigate?: () => void }) => {
  const { t } = useTranslation()
  const locale = useLocale()
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const productTotal = useCartStore((state) => quantityForProduct(state.lines, line.slug))
  const announce = useAnnouncer((state) => state.announce)
  const name = localize(line.product.name, locale)
  const maxForLine = line.product.stock - (productTotal - line.quantity)

  return (
    <li className="flex gap-4 py-4">
      <Link to={`/product/${line.slug}`} onClick={onNavigate} className="shrink-0" tabIndex={-1} aria-hidden="true">
        <img src={productImageUrl(line.slug)} alt="" width={88} height={110} loading="lazy" className="h-[110px] w-[88px] rounded-2xl bg-blush-50 object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-ink">
            <Link to={`/product/${line.slug}`} onClick={onNavigate} className="hover:text-blush-700">
              {name}
            </Link>
          </h3>
          <p className="shrink-0 text-sm font-semibold">{formatCOP(line.lineTotal)}</p>
        </div>
        <p className="text-xs text-ink-soft">
          {t('cart.itemLength', { length: line.length })} · {formatCOP(line.unitPrice)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            max={maxForLine}
            onChange={(value) => setQuantity(line.id, value)}
            label={t('cart.quantityFor', { name })}
          />
          <button
            type="button"
            onClick={() => {
              removeItem(line.id)
              announce(t('cart.removed', { name }))
            }}
            aria-label={t('cart.removeItem', { name })}
            className="grid size-10 place-items-center rounded-full text-ink-soft transition hover:bg-blush-100 hover:text-blush-700"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  )
}
