import { screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp, resetStores } from '../../../test/renderApp'
import { useCartStore } from '../store/cartStore'

const normalized = (element: HTMLElement) => element.textContent?.replace(/\s/g, ' ')

describe('CartDrawer', () => {
  beforeEach(() => {
    resetStores()
    useCartStore.getState().addItem('heart', 35, 1)
  })

  const openDrawer = async () => {
    const utils = renderApp('/')
    await utils.user.click(await screen.findByRole('button', { name: 'Abrir bolsa, 1 artículo' }))
    const dialog = await screen.findByRole('dialog', { name: 'Tu bolsa' })
    return { ...utils, dialog }
  }

  it('opens as a modal dialog and moves focus inside', async () => {
    const { dialog } = await openDrawer()
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))
  })

  it('traps focus and closes with Escape, restoring focus to the trigger', async () => {
    const { user, dialog } = await openDrawer()
    for (let index = 0; index < 15; index += 1) {
      await user.tab()
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    }
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(screen.getByRole('button', { name: 'Abrir bolsa, 1 artículo' })).toHaveFocus()
  })

  it('updates quantities and totals', async () => {
    const { user, dialog } = await openDrawer()
    await user.click(within(dialog).getByRole('button', { name: 'Aumentar cantidad' }))
    expect(normalized(within(dialog).getByTestId('summary-subtotal'))).toBe('$ 109.800')
    expect(normalized(within(dialog).getByTestId('summary-total'))).toBe('$ 121.800')
    expect(within(dialog).getByText(/Te faltan/)).toBeInTheDocument()
  })

  it('validates discount codes', async () => {
    const { user, dialog } = await openDrawer()
    const input = within(dialog).getByRole('textbox', { name: 'Código de descuento' })
    await user.type(input, 'NOPE')
    await user.click(within(dialog).getByRole('button', { name: 'Aplicar' }))
    expect(within(dialog).getByText('Este código no es válido.')).toBeInTheDocument()

    await user.clear(input)
    await user.type(input, 'goodheart10')
    await user.click(within(dialog).getByRole('button', { name: 'Aplicar' }))
    expect(within(dialog).getByText('Código GOODHEART10 aplicado')).toBeInTheDocument()
    expect(normalized(within(dialog).getByTestId('summary-discount'))).toBe('−$ 5.490')
  })

  it('removes items and shows the empty state', async () => {
    const { user, dialog } = await openDrawer()
    await user.click(within(dialog).getByRole('button', { name: 'Eliminar Corazón Lila de la bolsa' }))
    expect(within(dialog).getByText('Tu bolsa está vacía')).toBeInTheDocument()
    expect(useCartStore.getState().lines).toEqual([])
  })
})
