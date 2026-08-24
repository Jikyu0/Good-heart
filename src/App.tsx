import { createHashRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { CartProvider } from './context/CartContext'
import { CartPage } from './pages/CartPage'
import { CollectionPage } from './pages/CollectionPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'

const router = createHashRouter([
  { path: '/', element: <Layout />, children: [
    { index: true, element: <HomePage /> },
    { path: 'collection', element: <CollectionPage /> },
    { path: 'product/:id', element: <ProductPage /> },
    { path: 'cart', element: <CartPage /> },
    { path: 'contact', element: <ContactPage /> },
    { path: '*', element: <NotFoundPage /> },
  ] },
])

export default function App() {
  return <CartProvider><RouterProvider router={router} /></CartProvider>
}
