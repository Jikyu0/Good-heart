import { Mail, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { SITE } from '../config/site'
import { assetUrl } from '../lib/assets'
import { Sparkle } from '../ui/Sparkle'

export const Footer = () => {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  const linkClass = 'text-sm text-ink-soft transition hover:text-blush-700'
  return (
    <footer className="bg-iridescent border-t border-blush-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <img src={assetUrl('brand/logo.png')} alt="Good Heart" width={546} height={145} loading="lazy" className="h-auto w-44" />
          <p className="max-w-xs text-sm text-ink-soft">{t('footer.tagline')}</p>
        </div>
        <nav aria-labelledby="footer-shop">
          <h2 id="footer-shop" className="mb-4 text-xs font-bold tracking-[0.18em] uppercase">
            {t('footer.shop')}
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link to="/shop" className={linkClass}>
                {t('nav.shop')}
              </Link>
            </li>
            <li>
              <Link to="/shop?style=celestial" className={linkClass}>
                {t('nav.collection')}
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className={linkClass}>
                {t('nav.wishlist')}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-help">
          <h2 id="footer-help" className="mb-4 text-xs font-bold tracking-[0.18em] uppercase">
            {t('footer.help')}
          </h2>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link to="/orders" className={linkClass}>
                {t('nav.orders')}
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                {t('nav.contact')}
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-xs font-bold tracking-[0.18em] uppercase">{t('footer.contact')}</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-blush-700">
                <Phone className="size-4" aria-hidden="true" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-blush-700">
                <Mail className="size-4" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blush-100">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Sparkle className="size-3 text-blush-500" />
            {t('footer.concept')}
          </p>
          <p>{t('footer.credits')}</p>
          <p>{t('footer.rights', { year })}</p>
        </div>
      </div>
    </footer>
  )
}
