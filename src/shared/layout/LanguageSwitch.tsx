import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocale } from '../i18n'

export const LanguageSwitch = () => {
  const { t, i18n } = useTranslation()
  const locale = useLocale()
  const next = locale === 'es' ? 'en' : 'es'
  return (
    <button
      type="button"
      onClick={() => void i18n.changeLanguage(next)}
      aria-label={t('nav.switchLanguage')}
      title={t('nav.switchLanguage')}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold tracking-[0.14em] text-ink transition hover:bg-blush-100"
    >
      <Languages className="size-4" aria-hidden="true" />
      <span aria-hidden="true">{next.toUpperCase()}</span>
    </button>
  )
}
