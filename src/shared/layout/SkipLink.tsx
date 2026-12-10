import { useTranslation } from 'react-i18next'

export const SkipLink = () => {
  const { t } = useTranslation()
  return (
    <a
      href="#main"
      className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t('common.skipToContent')}
    </a>
  )
}
