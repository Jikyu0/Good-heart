import { ChevronRight, Heart, ShoppingBag, Sparkles, Truck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { cn } from '../../../shared/lib/cn'
import { formatCOP } from '../../../shared/lib/money'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { AccordionItem } from '../../../shared/ui/Accordion'
import { Button, ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { QuantityStepper } from '../../../shared/ui/QuantityStepper'
import { Sparkle } from '../../../shared/ui/Sparkle'
import { useAddToCart } from '../../cart/hooks/useAddToCart'
import { quantityForProduct } from '../../cart/lib/cartLines'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_METHODS } from '../../cart/lib/totals'
import { useCartStore } from '../../cart/store/cartStore'
import { ProductBadges } from '../../catalog/components/ProductBadges'
import { ProductCard } from '../../catalog/components/ProductCard'
import { getProduct, getRelatedProducts } from '../../catalog/data/products'
import type { Product } from '../../catalog/model'
import { useWishlistToggle } from '../../wishlist/hooks/useWishlistToggle'
import { Gallery } from '../components/Gallery'
import { LengthSelector } from '../components/LengthSelector'
import { DEFAULT_LENGTH, unitPrice, type ChainLength } from '../lib/pricing'

const ProductNotFound = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.notFound.title'), t('meta.notFound.description'))
  return (
    <div className="container-page py-16">
      <EmptyState
        headingLevel="h2"
        title={t('product.notFoundTitle')}
        body={t('product.notFoundBody')}
        action={<ButtonLink to="/shop">{t('common.backToShop')}</ButtonLink>}
      />
    </div>
  )
}

const ProductDetail = ({ product }: { product: Product }) => {
  const { t } = useTranslation()
  const locale = useLocale()
  const name = localize(product.name, locale)
  usePageMeta(name, localize(product.description, locale))

  const [length, setLength] = useState<ChainLength>(DEFAULT_LENGTH)
  const [quantity, setQuantity] = useState(1)
  const inCart = useCartStore((state) => quantityForProduct(state.lines, product.slug))
  const available = Math.max(0, product.stock - inCart)
  const addToCart = useAddToCart()
  const { saved, toggle } = useWishlistToggle(product)
  const related = getRelatedProducts(product.slug, 4)
  const price = unitPrice(product, length)
  const safeQuantity = Math.min(quantity, Math.max(1, available))

  const handleAdd = () => {
    const added = addToCart(product, length, safeQuantity)
    if (added > 0) setQuantity(1)
  }

  return (
    <>
      <div className="bg-dreamy">
        <div className="container-page pt-6 pb-14 sm:pt-8 lg:pb-20">
          <nav aria-label={t('product.breadcrumb')} className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-ink-soft">
              <li>
                <Link to="/" className="hover:text-blush-700">
                  {t('nav.home')}
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="size-3" aria-hidden="true" />
                <Link to="/shop" className="hover:text-blush-700">
                  {t('nav.shop')}
                </Link>
              </li>
              <li className="flex items-center gap-1 font-semibold text-ink" aria-current="page">
                <ChevronRight className="size-3" aria-hidden="true" />
                {name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
            <Gallery product={product} />

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <ProductBadges product={product} />
                <h1 className="font-display text-5xl leading-[1.02] text-ink sm:text-6xl">{name}</h1>
                <p className="text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">
                  {product.styles.map((style) => t(`styles.${style}`)).join(' · ')} · {t(`metals.${product.metal}`)}
                </p>
                <p data-testid="product-price" className="text-2xl font-semibold text-ink" aria-live="polite">
                  {formatCOP(price)}
                </p>
                <p className="max-w-prose text-base leading-relaxed text-ink-soft">{localize(product.description, locale)}</p>
              </div>

              <LengthSelector value={length} onChange={setLength} />

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end gap-4">
                  <QuantityStepper value={safeQuantity} max={Math.max(1, available)} onChange={setQuantity} label={t('product.quantity')} showLabel />
                  <p className="pb-3 text-xs text-ink-soft">{t('product.inStock', { count: product.stock })}</p>
                </div>
                {available === 0 && <p className="text-sm font-semibold text-blush-700">{t('product.maxReached')}</p>}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" className="flex-1" onClick={handleAdd} disabled={available === 0}>
                    <ShoppingBag className="size-4" aria-hidden="true" />
                    {t('product.addToBag')}
                  </Button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={toggle}
                    aria-pressed={saved}
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 text-sm font-semibold text-ink transition hover:border-blush-400"
                  >
                    <Heart className={cn('size-4', saved && 'fill-blush-500 text-blush-500')} aria-hidden="true" />
                    {saved ? t('product.saved') : t('product.save')}
                  </motion.button>
                </div>
              </div>

              <ul className="grid gap-2 rounded-2xl bg-white/70 p-4 text-sm text-ink-soft ring-1 ring-ink/5 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <Truck className="size-4 text-blush-600" aria-hidden="true" />
                  {t('home.perks.shipping', { amount: formatCOP(FREE_SHIPPING_THRESHOLD) })}
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="size-4 text-blush-600" aria-hidden="true" />
                  {t('home.perks.handmade')}
                </li>
              </ul>

              <div>
                <h2 className="sr-only">{t('product.details')}</h2>
                <AccordionItem title={t('product.materials')} defaultOpen>
                  <p>{localize(product.materials, locale)}</p>
                  <p className="mt-2">{t('product.care')}</p>
                </AccordionItem>
                <AccordionItem title={t('product.shippingTitle')}>
                  {t('product.shippingBody', {
                    price: formatCOP(SHIPPING_METHODS.standard.price),
                    threshold: formatCOP(FREE_SHIPPING_THRESHOLD),
                    express: formatCOP(SHIPPING_METHODS.express.price),
                  })}
                </AccordionItem>
                <AccordionItem title={t('product.returnsTitle')}>{t('product.returnsBody')}</AccordionItem>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-page py-16">
          <div className="mb-8 flex items-center gap-3">
            <Sparkle chrome className="size-6" />
            <h2 id="related-heading" className="font-display text-4xl text-ink">
              {t('product.related')}
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

const ProductPage = () => {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  // Keying by slug resets length/quantity state when navigating between products.
  return product ? <ProductDetail key={product.slug} product={product} /> : <ProductNotFound />
}

export default ProductPage
