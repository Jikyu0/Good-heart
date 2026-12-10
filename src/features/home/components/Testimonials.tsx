import { Quote } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '../../../shared/ui/Reveal'
import { SectionHeading } from '../../../shared/ui/SectionHeading'
import { Sparkle } from '../../../shared/ui/Sparkle'

interface Testimonial {
  quote: string
  name: string
  city: string
}

export const Testimonials = () => {
  const { t } = useTranslation()
  const items = t('home.testimonials.items', { returnObjects: true }) as Testimonial[]
  return (
    <section aria-labelledby="testimonials-heading" className="container-page py-16 sm:py-24">
      <SectionHeading id="testimonials-heading" eyebrow={t('home.testimonials.eyebrow')} title={t('home.testimonials.title')} align="center" />
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.name}>
            <Reveal delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col gap-5 rounded-[1.75rem] bg-white p-6 shadow-soft ring-1 ring-ink/5">
                <div className="flex items-center justify-between">
                  <Quote className="size-6 text-blush-300" aria-hidden="true" />
                  <span className="flex gap-1 text-blush-400" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, star) => (
                      <Sparkle key={star} className="size-3" />
                    ))}
                  </span>
                </div>
                <blockquote className="font-display text-2xl leading-snug text-ink">“{item.quote}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 text-sm">
                  <span aria-hidden="true" className="bg-iridescent grid size-10 place-items-center rounded-full font-display text-lg text-blush-700">
                    {item.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="text-xs text-ink-soft">{item.city}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-xs text-ink-soft">{t('home.testimonials.disclaimer')}</p>
    </section>
  )
}
