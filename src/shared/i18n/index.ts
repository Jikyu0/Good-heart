import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import type { Locale, Localized } from '../../features/catalog/model'
import { en } from './locales/en'
import { es } from './locales/es'

export const LANGUAGE_STORAGE_KEY = 'good-heart-lang'
export const SUPPORTED_LOCALES: Locale[] = ['es', 'en']
export const DEFAULT_LOCALE: Locale = 'es'

const isLocale = (value: unknown): value is Locale => SUPPORTED_LOCALES.includes(value as Locale)

const readStoredLocale = (): Locale => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

const syncDocument = (locale: string) => {
  if (!isLocale(locale)) return
  document.documentElement.lang = locale
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, locale)
  } catch {
    // Storage can be unavailable (private mode); the switch still works for the session.
  }
}

void i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: readStoredLocale(),
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: SUPPORTED_LOCALES,
  interpolation: { escapeValue: false },
  returnObjects: false,
  initAsync: false,
})

document.documentElement.lang = i18n.language
i18n.on('languageChanged', syncDocument)

export const useLocale = (): Locale => {
  const { i18n: instance } = useTranslation()
  return isLocale(instance.language) ? instance.language : DEFAULT_LOCALE
}

export const localize = (value: Localized, locale: Locale): string => value[locale]

export default i18n
