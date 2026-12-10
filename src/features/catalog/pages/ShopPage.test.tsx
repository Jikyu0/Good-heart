import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from '../../cart/store/cartStore'
import { useWishlistStore } from '../../wishlist/store/wishlistStore'
import { renderApp, resetStores } from '../../../test/renderApp'

const productNames = () =>
  within(screen.getByRole('list', { name: 'Collares' }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent)

describe('ShopPage', () => {
  beforeEach(resetStores)

  it('lists all ten products by default', async () => {
    renderApp('/shop')
    expect(await screen.findByText('10 collares')).toBeInTheDocument()
    expect(productNames()).toHaveLength(10)
  })

  it('reads filters from the URL', async () => {
    renderApp('/shop?style=celestial')
    expect(await screen.findByText('4 collares')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Celestial' })).toBeChecked()
  })

  it('writes filters to the URL when toggled', async () => {
    const { user } = renderApp('/shop')
    await user.click(await screen.findByRole('checkbox', { name: 'Tono dorado' }))
    expect(screen.getByTestId('location')).toHaveTextContent('/shop?metal=gold')
    expect(screen.getByText('4 collares')).toBeInTheDocument()
  })

  it('searches by text and reflects it in the URL', async () => {
    const { user } = renderApp('/shop')
    await user.type(await screen.findByRole('searchbox', { name: 'Buscar' }), 'corazon')
    expect(productNames()).toEqual(['Corazón Lila', 'Alas de Ángel'])
    expect(screen.getByTestId('location')).toHaveTextContent('q=corazon')
  })

  it('sorts by price', async () => {
    const { user } = renderApp('/shop')
    await user.selectOptions(await screen.findByRole('combobox', { name: 'Ordenar por' }), 'price-desc')
    expect(productNames()[0]).toBe('Alas de Ángel')
    expect(screen.getByTestId('location')).toHaveTextContent('sort=price-desc')
  })

  it('filters by price range', async () => {
    const { user } = renderApp('/shop')
    await user.click(await screen.findByRole('radio', { name: /Más de/ }))
    expect(productNames()).toEqual(expect.arrayContaining(['Alas de Ángel', 'Estrella Cromada', 'Sueño de Luna']))
    expect(productNames()).toHaveLength(3)
  })

  it('shows an empty state and clears filters', async () => {
    const { user } = renderApp('/shop?q=zzz')
    expect(await screen.findByRole('heading', { name: 'No encontramos collares así' })).toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: 'Limpiar filtros' })[0])
    expect(screen.getByText('10 collares')).toBeInTheDocument()
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/shop$/)
  })

  it('quick-adds to the bag and toggles the wishlist from a card', async () => {
    const { user } = renderApp('/shop')
    await user.click(await screen.findByRole('button', { name: 'Agregar Corazón Lila a la bolsa' }))
    expect(useCartStore.getState().lines).toEqual([{ slug: 'heart', length: 35, quantity: 1 }])

    const heart = screen.getByRole('button', { name: 'Guardar Corazón Lila en favoritos' })
    await user.click(heart)
    expect(heart).toHaveAttribute('aria-pressed', 'true')
    expect(useWishlistStore.getState().slugs).toEqual(['heart'])
  })
})
