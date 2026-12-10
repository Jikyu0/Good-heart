import { screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { LANGUAGE_STORAGE_KEY } from '../shared/i18n'
import { renderApp, resetStores } from '../test/renderApp'

describe('language switch', () => {
  beforeEach(resetStores)

  it('renders Spanish by default', async () => {
    renderApp('/')
    const nav = await screen.findByRole('navigation', { name: 'Navegación principal' })
    expect(within(nav).getByRole('link', { name: 'Tienda' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('es')
  })

  it('switches to English, updates the document and persists the choice', async () => {
    const { user } = renderApp('/')
    await screen.findByRole('navigation', { name: 'Navegación principal' })

    await user.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Shop' })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: /dreamy hearts/i })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')
    await waitFor(() => expect(document.title).toBe('Good Heart · Handmade necklaces'))
  })

  it('translates product content too', async () => {
    const { user } = renderApp('/product/moon-dream')
    expect(await screen.findByRole('heading', { level: 1, name: 'Sueño de Luna' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Moon Dream' })).toBeInTheDocument()
  })
})
