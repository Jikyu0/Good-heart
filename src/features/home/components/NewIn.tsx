import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Reveal } from '../../../shared/ui/Reveal'
import { SectionHeading } from '../../../shared/ui/SectionHeading'
import { ProductCard } from '../../catalog/components/ProductCard'
import { getNewArrivals } from '../../catalog/data/products'

export const NewIn = () => {
  const { t } = useTranslation()
  const arrivals = getNewArrivals(4)
  return (
    <section aria-labelledby="new-in-heading" className="container-page py-16 sm:py-24">
      <SectionHeading
        id="new-in-heading"
        eyebrow={t('home.newIn.eyebrow')}
        title={t('home.newIn.title')}
        action={
          <Link to="/shop?sort=newest" className="inline-flex items-center gap-2 text-sm font-semibold text-blush-700 underline-offset-4 hover:underline">
            {t('common.viewAll')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {arrivals.map((product, index) => (
          <li key={product.slug} className="w-[72%] shrink-0 snap-start sm:w-auto">
            <Reveal delay={index * 0.08} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
