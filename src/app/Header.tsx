import { Heart, Menu, Package, Search, ShoppingBag, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router'
import { selectItemCount, useCartStore } from '../features/cart/store/cartStore'
import { FREE_SHIPPING_THRESHOLD } from '../features/cart/lib/totals'
import { useWishlistStore } from '../features/wishlist/store/wishlistStore'
import { LanguageSwitch } from '../shared/layout/LanguageSwitch'
import { assetUrl } from '../shared/lib/assets'
import { cn } from '../shared/lib/cn'
import { formatCOP } from '../shared/lib/money'
import { Sparkle } from '../shared/ui/Sparkle'

const NAV_ITEMS = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/shop', key: 'nav.shop', end: true },
  { to: '/shop?style=celestial', key: 'nav.collection', end: true },
  { to: '/contact', key: 'nav.contact', end: true },
] as const

const iconButton = 'relative grid size-11 place-items-center rounded-full text-ink transition hover:bg-blush-100'

const CountBadge = ({ count }: { count: number }) =>
  count > 0 ? (
    <motion.span
      key={count}
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      aria-hidden="true"
      className="absolute top-1 right-0.5 grid min-w-5 place-items-center rounded-full bg-blush-600 px-1 text-[0.65rem] leading-5 font-bold text-white"
    >
      {count}
    </motion.span>
  ) : null

export const Header = () => {
  const { t } = useTranslation()
  const { pathname, search } = useLocation()
  const itemCount = useCartStore(selectItemCount)
  const openDrawer = useCartStore((state) => state.openDrawer)
  const wishlistCount = useWishlistStore((state) => state.slugs.length)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMenuOpen(false), [pathname, search])

  const isActive = (to: string) => {
    const [path, query = ''] = to.split('?')
    return pathname === path && (query ? search === `?${query}` : search === '' || path !== '/shop')
  }

  const navLinks = (className: string) =>
    NAV_ITEMS.map((item) => (
      <li key={item.key}>
        <NavLink
          to={item.to}
          end={item.end}
          aria-current={isActive(item.to) ? 'page' : undefined}
          className={cn(className, isActive(item.to) && 'text-blush-700')}
        >
          {t(item.key)}
        </NavLink>
      </li>
    ))

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-[0.72rem] font-semibold tracking-wide text-cream">
        <Sparkle className="mr-2 inline size-3 text-blush-300" />
        {t('announcement', { amount: formatCOP(FREE_SHIPPING_THRESHOLD) })}
      </p>
      <header className="sticky top-0 z-40 border-b border-blush-100/80 bg-cream/85 backdrop-blur-lg">
        <div className="container-page flex h-18 items-center gap-2">
          <button
            type="button"
            className={cn(iconButton, 'lg:hidden')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>

          <Link to="/" aria-label={t('nav.homeLink')} className="mr-auto shrink-0 lg:mr-10">
            <img src={assetUrl('brand/logo.png')} alt="" width={546} height={145} className="h-9 w-auto sm:h-10" />
          </Link>

          <nav aria-label={t('nav.primary')} className="mr-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks('rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-blush-100')}
            </ul>
          </nav>

          <div className="flex items-center">
            <LanguageSwitch />
            <Link to="/shop" aria-label={t('nav.search')} className={cn(iconButton, 'hidden sm:grid')}>
              <Search className="size-5" aria-hidden="true" />
            </Link>
            <Link to="/orders" aria-label={t('nav.orders')} className={cn(iconButton, 'hidden sm:grid')}>
              <Package className="size-5" aria-hidden="true" />
            </Link>
            <Link to="/wishlist" aria-label={t('nav.wishlistCount', { count: wishlistCount })} className={iconButton}>
              <Heart className="size-5" aria-hidden="true" />
              <CountBadge count={wishlistCount} />
            </Link>
            <button type="button" onClick={openDrawer} aria-label={t('nav.openBag', { count: itemCount })} className={iconButton}>
              <ShoppingBag className="size-5" aria-hidden="true" />
              <CountBadge count={itemCount} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label={t('nav.primary')}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-blush-100 lg:hidden"
            >
              <ul className="container-page flex flex-col py-3">
                {navLinks('block rounded-2xl px-3 py-3 font-display text-2xl text-ink hover:bg-blush-100')}
                <li>
                  <NavLink to="/orders" className="block rounded-2xl px-3 py-3 font-display text-2xl text-ink hover:bg-blush-100">
                    {t('nav.orders')}
                  </NavLink>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
