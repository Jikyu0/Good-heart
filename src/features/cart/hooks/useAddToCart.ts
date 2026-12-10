import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useAnnouncer } from '../../../shared/lib/announcer'
import { localize, useLocale } from '../../../shared/i18n'
import type { Product } from '../../catalog/model'
import type { ChainLength } from '../../product/lib/pricing'
import { useCartStore } from '../store/cartStore'

/** Adds a product to the bag, announces the result and opens the drawer. */
export const useAddToCart = () => {
  const { t } = useTranslation()
  const locale = useLocale()
  const addItem = useCartStore((state) => state.addItem)
  const openDrawer = useCartStore((state) => state.openDrawer)
  const announce = useAnnouncer((state) => state.announce)

  return useCallback(
    (product: Product, length: ChainLength, quantity = 1): number => {
      const added = addItem(product.slug, length, quantity)
      const name = localize(product.name, locale)
      if (added === 0) {
        announce(t('product.maxReached'))
      } else {
        announce(added < quantity ? t('product.limited', { count: added }) : t('product.added', { name }))
        openDrawer()
      }
      return added
    },
    [addItem, announce, locale, openDrawer, t],
  )
}
