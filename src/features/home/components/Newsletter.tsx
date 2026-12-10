import { CheckCircle2, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { isBlank, isValidEmail } from '../../../shared/lib/validation'
import { Button } from '../../../shared/ui/Button'
import { TextField } from '../../../shared/ui/Field'

export const Newsletter = () => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [subscribed, setSubscribed] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (isBlank(email)) return setError(t('checkout.errors.required'))
    if (!isValidEmail(email)) return setError(t('checkout.errors.email'))
    setError(undefined)
    setSubscribed(true)
  }

  if (subscribed) {
    return (
      <p role="status" className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 text-sm font-semibold text-ink">
        <CheckCircle2 className="size-5 shrink-0 text-blush-600" aria-hidden="true" />
        {t('home.newsletter.success')}
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <TextField
        label={t('home.newsletter.label')}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={t('home.newsletter.placeholder')}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={error}
        hint={t('home.newsletter.privacy')}
        className="flex-1"
      />
      <Button type="submit" size="lg" className="sm:mt-7">
        <Mail className="size-4" aria-hidden="true" />
        {t('home.newsletter.submit')}
      </Button>
    </form>
  )
}
