import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { PageHeader } from '../../../shared/ui/PageHeader'
import { CartLineItem } from '../components/CartLineItem'
import { DiscountForm } from '../components/DiscountForm'
import { OrderSummary } from '../components/OrderSummary'
import { useCartSummary } from '../hooks/useCartSummary'

const CartPage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.cart.title'), t('meta.cart.description'))
  const { lines, totals, discountCode } = useCartSummary()

  return (
    <>
      <PageHeader title={t('cart.title')} />
      <div className="container-page py-10">
        {lines.length === 0 ? (
          <EmptyState title={t('cart.empty')} body={t('cart.emptyBody')} action={<ButtonLink to="/shop">{t('common.continueShopping')}</ButtonLink>} />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <section aria-labelledby="cart-items-heading">
              <h2 id="cart-items-heading" className="sr-only">
                {t('cart.title')}
              </h2>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {lines.map((line) => (
                  <CartLineItem key={line.id} line={line} />
                ))}
              </ul>
            </section>
            <aside aria-labelledby="cart-summary-heading" className="flex h-fit flex-col gap-5 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/5 lg:sticky lg:top-28">
              <h2 id="cart-summary-heading" className="font-display text-3xl">
                {t('cart.summary')}
              </h2>
              <DiscountForm />
              <OrderSummary totals={totals} discountCode={discountCode} shippingLabel={t('cart.shippingEstimate')} showFreeShippingProgress />
              <ButtonLink to="/checkout" size="lg">
                {t('cart.checkout')}
              </ButtonLink>
              <ButtonLink to="/shop" variant="ghost">
                {t('common.continueShopping')}
              </ButtonLink>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}

export default CartPage
