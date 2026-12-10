import { MotionConfig } from 'motion/react'
import { Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import { CartDrawer } from '../features/cart/components/CartDrawer'
import { Footer } from '../shared/layout/Footer'
import { LiveRegion } from '../shared/layout/LiveRegion'
import { ScrollToTop } from '../shared/layout/ScrollToTop'
import { SkipLink } from '../shared/layout/SkipLink'
import { Sparkle } from '../shared/ui/Sparkle'
import { Header } from './Header'

const PageFallback = () => {
  const { t } = useTranslation()
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status">
      <Sparkle chrome className="animate-twinkle size-10" />
      <span className="sr-only">{t('common.loading')}</span>
    </div>
  )
}

export const AppLayout = () => (
  <MotionConfig reducedMotion="user">
    <ScrollToTop />
    <SkipLink />
    <div className="flex min-h-svh flex-col">
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
    <CartDrawer />
    <LiveRegion />
  </MotionConfig>
)
