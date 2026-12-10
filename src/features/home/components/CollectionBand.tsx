import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { localize, useLocale } from '../../../shared/i18n'
import { assetUrl, productImageUrl } from '../../../shared/lib/assets'
import { ButtonLink } from '../../../shared/ui/Button'
import { Reveal } from '../../../shared/ui/Reveal'
import { Sparkle } from '../../../shared/ui/Sparkle'
import { products } from '../../catalog/data/products'

export const CollectionBand = () => {
  const { t } = useTranslation()
  const locale = useLocale()
  const celestial = products.filter((product) => product.styles.includes('celestial')).slice(0, 3)

  return (
    <section aria-labelledby="collection-heading" className="relative isolate overflow-hidden py-20 sm:py-28">
      <img src={assetUrl('banners/collection.webp')} alt="" width={2400} height={1350} loading="lazy" decoding="async" className="absolute inset-0 -z-10 size-full object-cover" />
      <div className="container-page">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-[2.5rem] bg-white/55 px-6 py-12 text-center shadow-glow ring-1 ring-white/80 backdrop-blur-md sm:px-12">
          <Sparkle chrome className="animate-float size-10" />
          <p className="eyebrow">{t('home.collection.eyebrow')}</p>
          <h2 id="collection-heading" className="font-display text-5xl leading-none text-ink italic sm:text-7xl">
            {t('home.collection.title')}
          </h2>
          <p className="max-w-md text-base text-ink-soft">{t('home.collection.body')}</p>
          <ul className="mt-2 flex justify-center gap-3 sm:gap-5">
            {celestial.map((product, index) => (
              <li key={product.slug} className={index === 1 ? 'sm:-translate-y-3' : ''}>
                <Link to={`/product/${product.slug}`} className="group block w-24 sm:w-32">
                  <img
                    src={productImageUrl(product.slug, 'detail')}
                    alt=""
                    width={1200}
                    height={1200}
                    loading="lazy"
                    className="aspect-square w-full rounded-3xl object-cover shadow-soft ring-4 ring-white transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]"
                  />
                  <span className="mt-2 block text-xs font-semibold text-ink group-hover:text-blush-700">{localize(product.name, locale)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink to="/shop?style=celestial" size="lg" className="mt-2">
            {t('home.collection.cta')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
