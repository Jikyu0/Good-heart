import { useAnnouncer } from '../lib/announcer'

/** Single polite live region for transient feedback (cart, wishlist, discounts). */
export const LiveRegion = () => {
  const message = useAnnouncer((state) => state.message)
  return (
    <div data-testid="live-region" role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  )
}
