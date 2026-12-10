import { screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from '../../cart/store/cartStore'
import { useWishlistStore } from '../../wishlist/store/wishlistStore'
import { renderApp, resetStores } from '../../../test/renderApp'

describe('ProductPage', () => {
  beforeEach(resetStores)

  it('renders the product with its price', async () => {
    renderApp('/product/heart')
    expect(await screen.findByRole('heading', { level: 1, name: 'Corazón Lila' })).toBeInTheDocument()
    expect(screen.getByTestId('product-price').textContent?.replace(/\s/g, ' ')).toBe('$ 54.900')
    await waitFor(() => expect(document.title).toBe('Corazón Lila · Good Heart'))
  })

  it('updates the price when choosing a longer chain', async () => {
    const { user } = renderApp('/product/heart')
    await user.click(await screen.findByRole('radio', { name: '45 cm' }))
    expect(screen.getByTestId('product-price').textContent?.replace(/\s/g, ' ')).toBe('$ 60.900')
  })

  it('limits the quantity to the available stock', async () => {
    const { user } = renderApp('/product/angel-wings')
    const increase = await screen.findByRole('button', { name: 'Aumentar cantidad' })
    await user.click(increase)
    expect(screen.getByRole('spinbutton', { name: 'Cantidad' })).toHaveValue(2)
    expect(increase).toBeDisabled()
  })

  it('adds the selected configuration to the bag, announces it and opens the drawer', async () => {
    const { user } = renderApp('/product/angel-wings')
    await user.click(await screen.findByRole('radio', { name: '40 cm' }))
    await user.click(screen.getByRole('button', { name: 'Aumentar cantidad' }))
    await user.click(screen.getByRole('button', { name: 'Agregar a la bolsa' }))

    expect(useCartStore.getState().lines).toEqual([{ slug: 'angel-wings', length: 40, quantity: 2 }])
    await waitFor(() => expect(screen.getByTestId('live-region')).toHaveTextContent('Alas de Ángel se agregó a tu bolsa'))
    expect(await screen.findByRole('dialog', { name: 'Tu bolsa' })).toBeInTheDocument()
  })

  it('toggles the wishlist', async () => {
    const { user } = renderApp('/product/heart')
    const button = await screen.findByRole('button', { name: 'Guardar en favoritos' })
    await user.click(button)
    expect(useWishlistStore.getState().slugs).toEqual(['heart'])
    expect(screen.getByRole('button', { name: 'Guardado en favoritos' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('switches gallery images and supports keyboard zoom', async () => {
    const { user } = renderApp('/product/heart')
    const gallery = await screen.findByRole('region', { name: 'Galería de imágenes' })
    await user.click(within(gallery).getByRole('button', { name: 'Ver imagen 2' }))
    expect(within(gallery).getByRole('img', { name: /Primer plano del corazón plateado/ })).toBeInTheDocument()

    const zoom = within(gallery).getByRole('button', { name: 'Ampliar imagen' })
    zoom.focus()
    await user.keyboard('{Enter}')
    expect(within(gallery).getByRole('button', { name: 'Reducir imagen' })).toHaveAttribute('aria-pressed', 'true')
    await user.keyboard('{Escape}')
    expect(within(gallery).getByRole('button', { name: 'Ampliar imagen' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('shows related products', async () => {
    renderApp('/product/moon-dream')
    expect(await screen.findByRole('heading', { name: 'También te puede gustar' })).toBeInTheDocument()
  })

  it('shows a not-found state for unknown slugs', async () => {
    renderApp('/product/unicorn')
    expect(await screen.findByRole('heading', { name: 'Este collar no existe (todavía)' })).toBeInTheDocument()
  })
})
