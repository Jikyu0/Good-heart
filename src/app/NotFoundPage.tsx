import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../shared/lib/usePageMeta'
import { ButtonLink } from '../shared/ui/Button'
import { Sparkle } from '../shared/ui/Sparkle'

const NotFoundPage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.notFound.title'), t('meta.notFound.description'))
  return (
    <div className="bg-dreamy">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
        <Sparkle chrome className="animate-float size-16" />
        <p className="text-chrome font-display text-8xl leading-none">404</p>
        <h1 className="font-display text-4xl">{t('notFound.title')}</h1>
        <p className="text-ink-soft">{t('notFound.body')}</p>
        <ButtonLink to="/" size="lg" className="mt-4">
          {t('notFound.cta')}
        </ButtonLink>
      </div>
    </div>
  )
}

export default NotFoundPage
