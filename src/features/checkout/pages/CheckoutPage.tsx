import { Info } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { productImageUrl } from '../../../shared/lib/assets'
import { formatCOP } from '../../../shared/lib/money'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { ButtonLink } from '../../../shared/ui/Button'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { PageHeader } from '../../../shared/ui/PageHeader'
import { OrderSummary } from '../../cart/components/OrderSummary'
import { useCartSummary } from '../../cart/hooks/useCartSummary'
import type { ShippingMethod } from '../../cart/lib/totals'
import { useCartStore } from '../../cart/store/cartStore'
import { useOrdersStore } from '../../orders/store/ordersStore'
import { CHECKOUT_STEPS, CheckoutProgress } from '../components/CheckoutProgress'
import { MethodStep } from '../components/MethodStep'
import { PaymentStep } from '../components/PaymentStep'
import { ShippingStep } from '../components/ShippingStep'
import { buildOrder } from '../lib/buildOrder'
import type { CardFormValues } from '../lib/card'
import { EMPTY_SHIPPING_FORM, type ShippingFormValues } from '../lib/shippingForm'

/** Simulated gateway latency so the processing state is perceivable. */
export const PAYMENT_DELAY_MS = 700

const EMPTY_CARD: CardFormValues = { number: '', name: '', expiry: '', cvc: '' }

const CheckoutPage = () => {
  const { t } = useTranslation()
  const locale = useLocale()
  usePageMeta(t('meta.checkout.title'), t('meta.checkout.description'))
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [shipping, setShipping] = useState<ShippingFormValues>(EMPTY_SHIPPING_FORM)
  const [method, setMethod] = useState<ShippingMethod>('standard')
  const [card, setCard] = useState<CardFormValues>(EMPTY_CARD)
  const [processing, setProcessing] = useState(false)
  const { lines, totals, discountCode } = useCartSummary(method)
  const clearCart = useCartStore((state) => state.clear)
  const addOrder = useOrdersStore((state) => state.addOrder)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    stepHeading.current?.focus()
    window.scrollTo({ top: 0 })
  }, [step])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const placeOrder = () => {
    setProcessing(true)
    timer.current = window.setTimeout(() => {
      const order = buildOrder({ lines, totals, discountCode, shippingMethod: method, shipping, card })
      addOrder(order)
      setCard(EMPTY_CARD)
      navigate(`/orders/${order.id}`, { state: { justPlaced: true } })
      clearCart()
    }, PAYMENT_DELAY_MS)
  }

  if (lines.length === 0 && !processing) {
    return (
      <div className="container-page py-16">
        <EmptyState title={t('checkout.emptyTitle')} body={t('checkout.emptyBody')} action={<ButtonLink to="/shop">{t('common.backToShop')}</ButtonLink>} />
      </div>
    )
  }

  return (
    <>
      <PageHeader title={t('checkout.title')}>
        <p role="note" className="mt-5 flex max-w-2xl items-start gap-2 rounded-2xl bg-lilac-100 px-4 py-3 text-sm font-semibold text-lilac-700">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t('checkout.demoNotice')}
        </p>
      </PageHeader>
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_380px]">
        <section aria-labelledby="checkout-step-heading">
          <CheckoutProgress current={step} />
          <h2 id="checkout-step-heading" ref={stepHeading} tabIndex={-1} className="sr-only">
            {t(`checkout.steps.${CHECKOUT_STEPS[step]}`)}
          </h2>
          {step === 0 && <ShippingStep values={shipping} onChange={setShipping} onSubmit={() => setStep(1)} />}
          {step === 1 && (
            <MethodStep
              value={method}
              subtotal={totals.subtotal}
              discountCode={discountCode}
              onChange={setMethod}
              onBack={() => setStep(0)}
              onSubmit={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <PaymentStep
              values={card}
              onChange={setCard}
              onBack={() => setStep(1)}
              onSubmit={placeOrder}
              totalLabel={formatCOP(totals.total)}
              processing={processing}
            />
          )}
        </section>

        <aside aria-labelledby="checkout-summary-heading" className="flex h-fit flex-col gap-5 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/5 lg:sticky lg:top-28">
          <h2 id="checkout-summary-heading" className="font-display text-3xl">
            {t('cart.summary')}
          </h2>
          <ul className="flex flex-col gap-3">
            {lines.map((line) => (
              <li key={line.id} className="flex items-center gap-3 text-sm">
                <span className="relative shrink-0">
                  <img src={productImageUrl(line.slug)} alt="" width={56} height={70} loading="lazy" className="h-[70px] w-14 rounded-xl object-cover" />
                  <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-ink text-[0.65rem] font-bold text-cream">{line.quantity}</span>
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{localize(line.product.name, locale)}</span>
                  <span className="text-xs text-ink-soft">{t('cart.itemLength', { length: line.length })}</span>
                </span>
                <span className="font-semibold">{formatCOP(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <OrderSummary totals={totals} discountCode={discountCode} shippingLabel={`${t('cart.shipping')} · ${t(`checkout.methods.${method}`)}`} />
        </aside>
      </div>
    </>
  )
}

export default CheckoutPage
