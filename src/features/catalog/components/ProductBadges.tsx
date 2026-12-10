import { useTranslation } from 'react-i18next'
import { cn } from '../../../shared/lib/cn'
import type { Product } from '../model'

const LOW_STOCK = 3

export const ProductBadges = ({ product, className }: { product: Product; className?: string }) => {
  const { t } = useTranslation()
  const lowStock = product.stock > 0 && product.stock <= LOW_STOCK
  if (product.badges.length === 0 && !lowStock && product.stock > 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {product.badges.map((badge) => (
        <li
          key={badge}
          className={cn(
            'rounded-full px-2.5 py-1 text-[0.68rem] font-bold tracking-[0.14em] uppercase',
            badge === 'new' ? 'surface-chrome text-ink' : 'bg-ink text-cream',
          )}
        >
          {t(`badges.${badge}`)}
        </li>
      ))}
      {product.stock === 0 && <li className="rounded-full bg-chrome-300 px-2.5 py-1 text-[0.68rem] font-bold uppercase">{t('badges.soldOut')}</li>}
      {lowStock && (
        <li className="rounded-full bg-blush-100 px-2.5 py-1 text-[0.68rem] font-bold tracking-wide text-blush-700">
          {t('badges.lowStock', { count: product.stock })}
        </li>
      )}
    </ul>
  )
}
