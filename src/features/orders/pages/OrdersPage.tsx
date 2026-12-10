import { ChevronRight, Package } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useLocale } from '../../../shared/i18n'
import { productImageUrl } from '../../../shared/lib/assets'
import { formatDate } from '../../../shared/lib/dates'
import { formatCOP } from '../../../shared/lib/money'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { PageHeader } from '../../../shared/ui/PageHeader'
import { useOrdersStore } from '../store/ordersStore'

const OrdersPage = () => {
  const { t } = useTranslation()
  const locale = useLocale()
  usePageMeta(t('meta.orders.title'), t('meta.orders.description'))
  const orders = useOrdersStore((state) => state.orders)

  return (
    <>
      <PageHeader title={t('orders.title')} intro={t('orders.intro')} />
      <div className="container-page py-10">
        {orders.length === 0 ? (
          <EmptyState title={t('orders.empty')} action={<ButtonLink to="/shop">{t('common.continueShopping')}</ButtonLink>} />
        ) : (
          <ul className="flex flex-col gap-4">
            {orders.map((order) => {
              const count = order.items.reduce((sum, item) => sum + item.quantity, 0)
              return (
                <li key={order.id}>
                  <article className="flex flex-col gap-4 rounded-[1.75rem] bg-white p-5 shadow-soft ring-1 ring-ink/5 sm:flex-row sm:items-center">
                    <div className="flex -space-x-3">
                      {order.items.slice(0, 3).map((item) => (
                        <img
                          key={`${item.slug}:${item.length}`}
                          src={productImageUrl(item.slug)}
                          alt=""
                          width={56}
                          height={70}
                          loading="lazy"
                          className="h-[70px] w-14 rounded-xl object-cover ring-2 ring-white"
                        />
                      ))}
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <h2 className="font-mono text-base font-semibold">{order.id}</h2>
                      <p className="text-sm text-ink-soft">
                        {t('orders.placedOn', { date: formatDate(order.createdAt, locale) })} · {t('orders.itemsCount', { count })}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-lilac-700">
                        <Package className="size-3.5" aria-hidden="true" />
                        {t('orders.status')}
                      </p>
                    </div>
                    <p className="font-display text-2xl">{formatCOP(order.totals.total)}</p>
                    <Link
                      to={`/orders/${order.id}`}
                      aria-label={t('orders.viewDetail', { id: order.id })}
                      className="grid size-11 place-items-center self-end rounded-full bg-blush-100 text-ink transition hover:bg-ink hover:text-cream sm:self-auto"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </Link>
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}

export default OrdersPage
