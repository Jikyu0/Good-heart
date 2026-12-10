import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { SITE } from '../../../shared/config/site'
import { usePageMeta } from '../../../shared/lib/usePageMeta'
import { isBlank, isValidEmail } from '../../../shared/lib/validation'
import { Button } from '../../../shared/ui/Button'
import { SelectField, TextAreaField, TextField } from '../../../shared/ui/Field'
import { PageHeader } from '../../../shared/ui/PageHeader'

const TOPICS = ['order', 'custom', 'wholesale', 'other'] as const
type Values = { name: string; email: string; topic: (typeof TOPICS)[number]; message: string }
const EMPTY: Values = { name: '', email: '', topic: 'order', message: '' }

const ContactPage = () => {
  const { t } = useTranslation()
  usePageMeta(t('meta.contact.title'), t('meta.contact.description'))
  const [values, setValues] = useState<Values>(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)

  const errors: Partial<Record<keyof Values, string>> = {}
  if (submitted) {
    if (isBlank(values.name)) errors.name = t('checkout.errors.required')
    if (isBlank(values.email)) errors.email = t('checkout.errors.required')
    else if (!isValidEmail(values.email)) errors.email = t('checkout.errors.email')
    if (values.message.trim().length < 10) errors.message = t('contact.messageShort')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    const valid = !isBlank(values.name) && isValidEmail(values.email) && values.message.trim().length >= 10
    if (valid) {
      setSentTo(values.name.trim())
      setValues(EMPTY)
      setSubmitted(false)
    }
  }

  const channels = [
    { icon: Phone, label: t('contact.phone'), value: SITE.phone, href: SITE.phoneHref },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: t('contact.studio'), value: SITE.city },
    { icon: Clock, label: t('contact.hours'), value: '' },
  ]

  return (
    <>
      <PageHeader eyebrow={t('nav.contact')} title={t('contact.title')} intro={t('contact.intro')} />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_340px]">
        <section aria-labelledby="contact-form-heading" className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-ink/5 sm:p-8">
          <h2 id="contact-form-heading" className="sr-only">
            {t('contact.title')}
          </h2>
          {sentTo ? (
            <div role="status" className="flex flex-col items-start gap-4">
              <p className="font-display text-3xl">{t('contact.success', { name: sentTo })}</p>
              <Button variant="secondary" onClick={() => setSentTo(null)}>
                {t('contact.sendAnother')}
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <TextField label={t('contact.name')} autoComplete="name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} error={errors.name} />
              <TextField
                label={t('contact.email')}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => setValues({ ...values, email: e.target.value })}
                error={errors.email}
              />
              <SelectField
                label={t('contact.topic')}
                value={values.topic}
                onChange={(e) => setValues({ ...values, topic: e.target.value as Values['topic'] })}
                className="sm:col-span-2"
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {t(`contact.topics.${topic}`)}
                  </option>
                ))}
              </SelectField>
              <TextAreaField
                label={t('contact.message')}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
                error={errors.message}
                className="sm:col-span-2"
              />
              <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-start">
                <Send className="size-4" aria-hidden="true" />
                {t('contact.submit')}
              </Button>
            </form>
          )}
        </section>
        <aside aria-labelledby="contact-info-heading" className="bg-iridescent h-fit rounded-[2rem] p-6 ring-1 ring-blush-100">
          <h2 id="contact-info-heading" className="mb-4 font-display text-3xl">
            {t('contact.info')}
          </h2>
          <ul className="flex flex-col gap-4 text-sm">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-blush-600">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{label}</span>
                  {href ? (
                    <a href={href} className="text-ink-soft underline-offset-4 hover:text-blush-700 hover:underline">
                      {value}
                    </a>
                  ) : (
                    value && <span className="text-ink-soft">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}

export default ContactPage
