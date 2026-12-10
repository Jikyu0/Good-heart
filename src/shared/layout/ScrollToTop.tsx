import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Resets scroll on navigation, which SPAs don't do by default. */
export const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}
