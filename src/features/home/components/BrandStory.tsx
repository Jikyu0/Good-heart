import { useTranslation } from 'react-i18next'
import { productImageUrl } from '../../../shared/lib/assets'
import { Reveal } from '../../../shared/ui/Reveal'
import { Sparkle } from '../../../shared/ui/Sparkle'

export const BrandStory = () => {
  const { t } = useTranslation()
  const stats = [
    { value: '≤ 10', label: t('home.story.stat1') },
    { value: '100%', label: t('home.story.stat2') },
    { value: '∞', label: t('home.story.stat3') },
  ]
  return (
    <section id="story" aria-labelledby="story-heading" className="bg-iridescent py-16 sm:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src={productImageUrl('sparkle-star', 'detail')}
            alt=""
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full rounded-[2.5rem] object-cover shadow-glow"
          />
          <img
            src={productImageUrl('heart', 'detail')}
            alt=""
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
            className="absolute -right-3 -bottom-8 w-2/5 rounded-[1.75rem] object-cover shadow-soft ring-8 ring-cream sm:-right-8"
          />
          <Sparkle chrome className="animate-twinkle absolute -top-4 -left-3 size-12" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-3">{t('home.story.eyebrow')}</p>
          <h2 id="story-heading" className="font-display text-4xl leading-[1.05] sm:text-5xl">
            {t('home.story.title')}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">{t('home.story.body1')}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">{t('home.story.body2')}</p>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse rounded-2xl bg-white/70 p-4 text-center ring-1 ring-white">
                <dt className="text-xs text-ink-soft">{stat.label}</dt>
                <dd className="text-chrome font-display text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
