import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { PageHeader } from '../../../shared/ui/PageHeader'
import { ProductCard } from '../../catalog/components/ProductCard'
import { getProduct } from '../../catalog/data/products'
import type { Product } from '../../catalog/model'
import { useWishlistStore } from '../store/wishlistStore'

const WishlistPage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.wishlist.title'), t('meta.wishlist.description'))
  const slugs = useWishlistStore((state) => state.slugs)
  const saved = slugs.map(getProduct).filter((product): product is Product => Boolean(product))

  return (
    <>
      <PageHeader title={t('wishlist.title')} intro={t('wishlist.intro')} />
      <div className="container-page py-10">
        {saved.length === 0 ? (
          <EmptyState title={t('wishlist.empty')} body={t('wishlist.emptyBody')} action={<ButtonLink to="/shop">{t('common.backToShop')}</ButtonLink>} />
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {saved.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} headingLevel="h2" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default WishlistPage
