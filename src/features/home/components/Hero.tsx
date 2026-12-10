import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { assetUrl } from '../../../shared/lib/assets'
import { ButtonLink } from '../../../shared/ui/Button'
import { Sparkle } from '../../../shared/ui/Sparkle'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export const Hero = () => {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-blush-100">
      <img
        src={assetUrl('banners/hero.webp')}
        alt=""
        width={2400}
        height={1350}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[72%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-cream via-cream/75 to-cream/0 sm:bg-gradient-to-r sm:from-cream/95 sm:via-cream/70 sm:to-transparent" />
      <Sparkle chrome className="animate-twinkle absolute top-[14%] left-[46%] hidden size-10 sm:block" />
      <Sparkle chrome className="animate-twinkle absolute top-[62%] left-[38%] hidden size-5 [animation-delay:1.4s] sm:block" />

      <div className="container-page flex min-h-[min(88svh,760px)] items-end pt-56 pb-14 sm:items-center sm:pt-24 sm:pb-24">
        <div className="max-w-xl">
          <motion.p {...fadeUp(0)} className="eyebrow mb-4 flex items-center gap-2">
            <Sparkle className="size-3 text-blush-500" />
            {t('home.hero.eyebrow')}
          </motion.p>
          <motion.h1 {...fadeUp(0.1)} id="hero-heading" className="font-display text-5xl leading-[0.98] text-ink sm:text-6xl lg:text-7xl">
            {t('home.hero.title')} <em className="text-chrome block pb-1 italic">{t('home.hero.titleAccent')}</em>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            {t('home.hero.body')}
          </motion.p>
          <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/shop" size="lg">
              {t('home.hero.cta')}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/shop?sort=newest" size="lg" variant="secondary">
              {t('home.hero.secondary')}
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
