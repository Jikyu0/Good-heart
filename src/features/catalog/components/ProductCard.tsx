import { Heart, ShoppingBag } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { PRODUCT_IMAGE_SIZE, productImageUrl } from '../../../shared/lib/assets'
import { cn } from '../../../shared/lib/cn'
import { formatCOP } from '../../../shared/lib/money'
import { useAddToCart } from '../../cart/hooks/useAddToCart'
import { DEFAULT_LENGTH } from '../../product/lib/pricing'
import { useWishlistToggle } from '../../wishlist/hooks/useWishlistToggle'
import type { Product } from '../model'
import { ProductBadges } from './ProductBadges'

interface ProductCardProps {
  product: Product
  headingLevel?: 'h2' | 'h3'
  /** Load eagerly when the card is likely above the fold. */
  priority?: boolean
}

export const ProductCard = ({ product, headingLevel: Heading = 'h3', priority = false }: ProductCardProps) => {
  const { t } = useTranslation()
  const locale = useLocale()
  const addToCart = useAddToCart()
  const { saved, toggle } = useWishlistToggle(product)
  const name = localize(product.name, locale)
  const href = `/product/${product.slug}`

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-blush-50 shadow-soft ring-1 ring-ink/5">
        <Link to={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <img
            src={productImageUrl(product.slug)}
            alt=""
            {...PRODUCT_IMAGE_SIZE.main}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-cover transition duration-700 ease-(--ease-soft) group-hover:scale-[1.03]"
          />
          <img
            src={productImageUrl(product.slug, 'detail')}
            alt=""
            {...PRODUCT_IMAGE_SIZE.detail}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover opacity-0 transition duration-700 ease-(--ease-soft) group-focus-within:opacity-100 group-hover:opacity-100"
          />
        </Link>
        <ProductBadges product={product} className="pointer-events-none absolute top-3 left-3" />
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={toggle}
          aria-pressed={saved}
          aria-label={t(saved ? 'product.removeFromWishlist' : 'product.addToWishlist', { name })}
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/85 text-ink shadow-soft backdrop-blur transition hover:text-blush-600"
        >
          <Heart className={cn('size-[18px] transition', saved && 'fill-blush-500 text-blush-500')} aria-hidden="true" />
        </motion.button>
        <button
          type="button"
          onClick={() => addToCart(product, DEFAULT_LENGTH, 1)}
          disabled={product.stock === 0}
          aria-label={t('product.quickAddLabel', { name })}
          className="absolute right-3 bottom-3 left-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/90 text-sm font-semibold text-ink shadow-soft backdrop-blur transition duration-300 hover:bg-ink hover:text-cream focus-visible:translate-y-0 focus-visible:opacity-100 disabled:opacity-50 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          {t('product.quickAdd')}
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 px-1 pt-4">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-ink-soft uppercase">
          {product.styles.map((style) => t(`styles.${style}`)).join(' · ')}
        </p>
        <Heading className="font-display text-2xl leading-tight text-ink">
          <Link to={href} className="transition hover:text-blush-700">
            {name}
          </Link>
        </Heading>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="text-sm font-semibold text-ink">{formatCOP(product.price)}</p>
          <p className="flex items-center gap-1.5 text-xs text-ink-soft">
            <span
              aria-hidden="true"
              className={cn('size-2.5 rounded-full ring-1 ring-ink/10', product.metal === 'gold' ? 'bg-gradient-to-br from-amber-100 to-amber-400' : 'bg-gradient-to-br from-white to-chrome-500')}
            />
            {t(`metals.${product.metal}`)}
          </p>
        </div>
      </div>
    </article>
  )
}
