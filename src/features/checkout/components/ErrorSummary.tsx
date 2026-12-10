import { AlertCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export const ErrorSummary = ({ count }: { count: number }) => {
  const { t } = useTranslation()
  if (count === 0) return null
  return (
    <p role="alert" className="flex items-center gap-2 rounded-2xl bg-blush-100 px-4 py-3 text-sm font-semibold text-blush-700">
      <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
      {t('checkout.errors.summary', { count })}
    </p>
  )
}
