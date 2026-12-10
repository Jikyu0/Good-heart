import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { productImageUrl } from '../../../shared/lib/assets'
import { Reveal } from '../../../shared/ui/Reveal'
import { SectionHeading } from '../../../shared/ui/SectionHeading'
import { products } from '../../catalog/data/products'
import { STYLES, type Style } from '../../catalog/model'

const COVER: Record<Style, string> = {
  romantic: 'coquette-bow',
  cute: 'pearl-cloud',
  celestial: 'moon-dream',
  garden: 'flowers',
  sweet: 'strawberry',
}

export const ShopByStyle = () => {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="styles-heading" className="container-page py-16 sm:py-24">
      <SectionHeading id="styles-heading" eyebrow={t('home.styles.eyebrow')} title={t('home.styles.title')} />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {STYLES.map((style, index) => {
          const count = products.filter((product) => product.styles.includes(style)).length
          return (
            <li key={style} className={index === 4 ? 'col-span-2 sm:col-span-1' : ''}>
              <Reveal delay={index * 0.06} className="h-full">
                <Link
                  to={`/shop?style=${style}`}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] p-4 shadow-soft ring-1 ring-ink/5"
                >
                  <img
                    src={productImageUrl(COVER[style], 'detail')}
                    alt=""
                    width={1200}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <span className="font-display text-3xl text-white">{t(`styles.${style}`)}</span>
                  <span className="text-xs font-semibold text-white/90">{t('home.styles.count', { count })}</span>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
