import { CalendarHeart, CreditCard, MapPin, PartyPopper } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useLocation, useParams } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { productImageUrl } from '../../../shared/lib/assets'
import { formatCalendarDate } from '../../../shared/lib/dates'
import { formatCOP } from '../../../shared/lib/money'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { Sparkle } from '../../../shared/ui/Sparkle'
import { OrderSummary } from '../../cart/components/OrderSummary'
import { CARD_BRAND_NAMES } from '../../checkout/lib/card'
import { useOrdersStore } from '../store/ordersStore'

const OrderDetailPage = () => {
  const { t } = useTranslation()
  const locale = useLocale()
  const { orderId = '' } = useParams()
  const { state } = useLocation() as { state: { justPlaced?: boolean } | null }
  const order = useOrdersStore((store) => store.orders.find((entry) => entry.id === orderId))
  const justPlaced = Boolean(state?.justPlaced)
  usePageMeta(justPlaced ? t('meta.confirmation.title') : orderId, t('meta.confirmation.description'))

  if (!order) {
    return (
      <div className="container-page py-16">
        <EmptyState title={t('confirmation.notFound')} action={<ButtonLink to="/orders">{t('confirmation.viewOrders')}</ButtonLink>} />
      </div>
    )
  }

  const card = 'rounded-[1.75rem] bg-white p-5 shadow-soft ring-1 ring-ink/5'

  return (
    <div className="bg-dreamy">
      <div className="container-page max-w-4xl py-12 sm:py-16">
        <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-10 flex flex-col items-center gap-4 text-center">
          <span className="relative grid size-20 place-items-center rounded-full bg-white shadow-glow">
            <PartyPopper className="size-8 text-blush-600" aria-hidden="true" />
            <Sparkle chrome className="animate-twinkle absolute -top-1 -right-2 size-6" />
          </span>
          <h1 className="font-display text-5xl leading-tight sm:text-6xl">{justPlaced ? t('confirmation.title') : order.id}</h1>
          {justPlaced && <p className="max-w-xl text-ink-soft">{t('confirmation.subtitle', { id: order.id, email: order.email })}</p>}
        </motion.header>

        <div className="grid gap-4 sm:grid-cols-3">
          <section aria-label={t('confirmation.orderNumber')} className={card}>
            <p className="eyebrow mb-2">{t('confirmation.orderNumber')}</p>
            <p className="font-mono text-lg font-semibold">{order.id}</p>
          </section>
          <section aria-label={t('confirmation.estimated')} className={card}>
            <p className="eyebrow mb-2 flex items-center gap-1.5">
              <CalendarHeart className="size-3.5" aria-hidden="true" />
              {t('confirmation.estimated')}
            </p>
            <p className="text-sm font-semibold first-letter:uppercase">
              {t('confirmation.estimatedRange', {
                from: formatCalendarDate(order.estimatedDelivery.earliest, locale),
                to: formatCalendarDate(order.estimatedDelivery.latest, locale),
              })}
            </p>
          </section>
          <section aria-label={t('confirmation.paidWith')} className={card}>
            <p className="eyebrow mb-2 flex items-center gap-1.5">
              <CreditCard className="size-3.5" aria-hidden="true" />
              {t('confirmation.paidWith')}
            </p>
            <p className="text-sm font-semibold">{t('confirmation.cardEnding', { brand: CARD_BRAND_NAMES[order.payment.brand] || 'Card', last4: order.payment.last4 })}</p>
          </section>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_320px]">
          <section aria-labelledby="order-items-heading" className={card}>
            <h2 id="order-items-heading" className="mb-3 font-display text-2xl">
              {t('confirmation.items')}
            </h2>
            <ul className="divide-y divide-ink/10">
              {order.items.map((item) => (
                <li key={`${item.slug}:${item.length}`} className="flex items-center gap-3 py-3 text-sm">
                  <img src={productImageUrl(item.slug)} alt="" width={56} height={70} loading="lazy" className="h-[70px] w-14 rounded-xl object-cover" />
                  <span className="flex-1">
                    <span className="block font-semibold">{localize(item.name, locale)}</span>
                    <span className="text-xs text-ink-soft">
                      {t('cart.itemLength', { length: item.length })} · ×{item.quantity}
                    </span>
                  </span>
                  <span className="font-semibold">{formatCOP(item.unitPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="flex flex-col gap-4">
            <section aria-label={t('confirmation.shipTo')} className={card}>
              <p className="eyebrow mb-2 flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {t('confirmation.shipTo')}
              </p>
              <p className="text-sm font-semibold">{order.shippingAddress.fullName}</p>
              <p className="text-sm text-ink-soft">{order.shippingAddress.address}</p>
              <p className="text-sm text-ink-soft">
                {order.shippingAddress.city}, {order.shippingAddress.department}
              </p>
            </section>
            <div className={card}>
              <OrderSummary totals={order.totals} discountCode={order.discountCode} shippingLabel={`${t('cart.shipping')} · ${t(`checkout.methods.${order.shippingMethod}`)}`} />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/orders" variant="secondary" size="lg">
            {t('confirmation.viewOrders')}
          </ButtonLink>
          <ButtonLink to="/shop" size="lg">
            {t('common.continueShopping')}
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage
