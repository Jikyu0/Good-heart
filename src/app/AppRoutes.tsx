import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { AppLayout } from './AppLayout'

const HomePage = lazy(() => import('../features/home/pages/HomePage'))
const ShopPage = lazy(() => import('../features/catalog/pages/ShopPage'))
const ProductPage = lazy(() => import('../features/product/pages/ProductPage'))
const CartPage = lazy(() => import('../features/cart/pages/CartPage'))
const CheckoutPage = lazy(() => import('../features/checkout/pages/CheckoutPage'))
const OrdersPage = lazy(() => import('../features/orders/pages/OrdersPage'))
const OrderDetailPage = lazy(() => import('../features/orders/pages/OrderDetailPage'))
const WishlistPage = lazy(() => import('../features/wishlist/pages/WishlistPage'))
const ContactPage = lazy(() => import('../features/contact/pages/ContactPage'))
const NotFoundPage = lazy(() => import('./NotFoundPage'))

export const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<HomePage />} />
      <Route path="shop" element={<ShopPage />} />
      <Route path="product/:slug" element={<ProductPage />} />
      <Route path="cart" element={<CartPage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="orders/:orderId" element={<OrderDetailPage />} />
      <Route path="wishlist" element={<WishlistPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)
