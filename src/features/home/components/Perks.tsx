import { HandHeart, RefreshCcw, Truck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatCOP } from '../../../shared/lib/money'
import { FREE_SHIPPING_THRESHOLD } from '../../cart/lib/totals'

export const Perks = () => {
  const { t } = useTranslation()
  const perks = [
    { icon: HandHeart, label: t('home.perks.handmade') },
    { icon: Truck, label: t('home.perks.shipping', { amount: formatCOP(FREE_SHIPPING_THRESHOLD) }) },
    { icon: RefreshCcw, label: t('home.perks.returns') },
  ]
  return (
    <ul className="container-page grid gap-3 py-6 sm:grid-cols-3">
      {perks.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center justify-center gap-3 rounded-full bg-white/70 px-5 py-3 text-sm font-semibold text-ink ring-1 ring-blush-100">
          <Icon className="size-4 text-blush-600" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  )
}
