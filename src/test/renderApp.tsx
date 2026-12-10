import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { AppRoutes } from '../app/AppRoutes'
import { useCartStore } from '../features/cart/store/cartStore'
import { useOrdersStore } from '../features/orders/store/ordersStore'
import { useWishlistStore } from '../features/wishlist/store/wishlistStore'

const LocationProbe = () => {
  const location = useLocation()
  return <output data-testid="location">{`${location.pathname}${location.search}`}</output>
}

export const resetStores = () => {
  useCartStore.setState({ lines: [], discountCode: null, isOpen: false })
  useWishlistStore.setState({ slugs: [] })
  useOrdersStore.setState({ orders: [] })
}

export const renderApp = (path = '/') => {
  const user = userEvent.setup()
  const utils = render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <LocationProbe />
    </MemoryRouter>,
  )
  return { user, ...utils }
}
