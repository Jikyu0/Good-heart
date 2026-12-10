import { ShoppingBag, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { useFocusTrap } from '../../../shared/lib/useFocusTrap'
import { Button, ButtonLink } from '../../../shared/ui/Button'
import { Sparkle } from '../../../shared/ui/Sparkle'
import { useCartSummary } from '../hooks/useCartSummary'
import { useCartStore } from '../store/cartStore'
import { CartLineItem } from './CartLineItem'
import { DiscountForm } from './DiscountForm'
import { OrderSummary } from './OrderSummary'

export const CartDrawer = () => {
  const { t } = useTranslation()
  const isOpen = useCartStore((state) => state.isOpen)
  const closeDrawer = useCartStore((state) => state.closeDrawer)
  const { lines, totals, discountCode } = useCartSummary()
  const panelRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const close = useCallback(() => closeDrawer(), [closeDrawer])

  useFocusTrap(panelRef, isOpen, close)

  useEffect(() => {
    closeDrawer()
  }, [pathname, closeDrawer])

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <header className="bg-iridescent flex items-center justify-between gap-4 border-b border-blush-100 px-5 py-4">
              <h2 id="cart-drawer-title" className="flex items-center gap-2 font-display text-3xl text-ink">
                <Sparkle chrome className="size-5" />
                {t('cart.title')}
              </h2>
              <button type="button" onClick={close} aria-label={t('common.close')} className="grid size-11 place-items-center rounded-full hover:bg-white/70">
                <X className="size-5" aria-hidden="true" />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag className="size-10 text-blush-400" aria-hidden="true" />
                <p className="font-display text-3xl">{t('cart.empty')}</p>
                <p className="text-sm text-ink-soft">{t('cart.emptyBody')}</p>
                <ButtonLink to="/shop" className="mt-3">
                  {t('common.continueShopping')}
                </ButtonLink>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  <ul className="divide-y divide-ink/10">
                    {lines.map((line) => (
                      <CartLineItem key={line.id} line={line} onNavigate={close} />
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-4 border-t border-ink/10 bg-white/60 px-5 py-5">
                  <DiscountForm />
                  <OrderSummary totals={totals} discountCode={discountCode} shippingLabel={t('cart.shippingEstimate')} showFreeShippingProgress />
                  <div className="flex flex-col gap-2">
                    <ButtonLink to="/checkout" size="lg">
                      {t('cart.checkout')}
                    </ButtonLink>
                    <Button variant="ghost" onClick={close}>
                      {t('common.continueShopping')}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
