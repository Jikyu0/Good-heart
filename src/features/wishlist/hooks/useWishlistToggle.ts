import { useTranslation } from 'react-i18next'
import { useAnnouncer } from '../../../shared/lib/announcer'
import { localize, useLocale } from '../../../shared/i18n'
import type { Product } from '../../catalog/model'
import { useWishlistStore } from '../store/wishlistStore'

export const useWishlistToggle = (product: Product) => {
  const { t } = useTranslation()
  const locale = useLocale()
  const saved = useWishlistStore((state) => state.slugs.includes(product.slug))
  const toggleSlug = useWishlistStore((state) => state.toggle)
  const announce = useAnnouncer((state) => state.announce)

  const toggle = () => {
    const name = localize(product.name, locale)
    const nowSaved = toggleSlug(product.slug)
    announce(t(nowSaved ? 'product.wishlistAdded' : 'product.wishlistRemoved', { name }))
  }

  return { saved, toggle }
}
