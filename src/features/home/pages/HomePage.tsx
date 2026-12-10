import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { Sparkle } from '../../../shared/ui/Sparkle'
import { BrandStory } from '../components/BrandStory'
import { CollectionBand } from '../components/CollectionBand'
import { Hero } from '../components/Hero'
import { NewIn } from '../components/NewIn'
import { Newsletter } from '../components/Newsletter'
import { Perks } from '../components/Perks'
import { ShopByStyle } from '../components/ShopByStyle'
import { Testimonials } from '../components/Testimonials'

const HomePage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.home.title'), t('meta.home.description'))
  return (
    <>
      <Hero />
      <Perks />
      <NewIn />
      <CollectionBand />
      <ShopByStyle />
      <BrandStory />
      <Testimonials />
      <section aria-labelledby="newsletter-heading" className="container-page pb-20">
        <div className="bg-dreamy relative overflow-hidden rounded-[2.5rem] px-6 py-12 ring-1 ring-blush-100 sm:px-12">
          <Sparkle chrome className="animate-twinkle absolute top-6 right-8 size-10" />
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 id="newsletter-heading" className="font-display text-4xl leading-tight sm:text-5xl">
                {t('home.newsletter.title')}
              </h2>
              <p className="mt-3 text-ink-soft">{t('home.newsletter.body')}</p>
            </div>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
