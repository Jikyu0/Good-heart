import type { Locale } from '../../features/catalog/model'

const localeTag: Record<Locale, string> = { es: 'es-CO', en: 'en-US' }

export const formatDate = (value: Date | string, locale: Locale, options: Intl.DateTimeFormatOptions = { dateStyle: 'long' }): string =>
  new Intl.DateTimeFormat(localeTag[locale], options).format(typeof value === 'string' ? new Date(value) : value)

/** Formats a YYYY-MM-DD string as a local calendar date (no timezone shift). */
export const formatCalendarDate = (isoDay: string, locale: Locale): string => {
  const [year, month, day] = isoDay.split('-').map(Number)
  return formatDate(new Date(year, month - 1, day), locale, { weekday: 'long', day: 'numeric', month: 'long' })
}

export const toIsoDay = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
