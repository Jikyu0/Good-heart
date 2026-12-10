import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp, resetStores } from '../../../test/renderApp'
import { useCartStore } from '../../cart/store/cartStore'
import { ORDERS_STORAGE_KEY, useOrdersStore } from '../../orders/store/ordersStore'

describe('checkout flow', () => {
  beforeEach(() => {
    resetStores()
    useCartStore.getState().addItem('heart', 35, 1)
    useCartStore.getState().addItem('moon-dream', 40, 1)
  })

  it('goes from the cart page to a confirmed order', async () => {
    const { user } = renderApp('/cart')

    await user.click(await screen.findByRole('link', { name: 'Finalizar compra' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Finalizar compra' })).toBeInTheDocument()
    expect(screen.getByText(/no se procesa ningún pago real/)).toBeInTheDocument()
    expect(screen.getByText('Paso 1 de 3')).toBeInTheDocument()

    // Step 1: validation
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Revisa los 6 campos marcados.')

    await user.type(screen.getByRole('textbox', { name: 'Nombre completo' }), 'Ana Pérez')
    await user.type(screen.getByRole('textbox', { name: 'Correo electrónico' }), 'ana@example.com')
    await user.type(screen.getByRole('textbox', { name: 'Celular' }), '3001234567')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Departamento' }), 'Antioquia')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Ciudad' }), 'Medellín')
    await user.type(screen.getByRole('textbox', { name: 'Dirección' }), 'Calle 10 # 43-12, apto 301')
    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    // Step 2: shipping method
    expect(await screen.findByText('Paso 2 de 3')).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /Exprés/ }))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    // Step 3: payment
    expect(await screen.findByText('Paso 3 de 3')).toBeInTheDocument()
    const number = screen.getByRole('textbox', { name: 'Número de tarjeta' })
    await user.type(number, '4242424242424241')
    expect(number).toHaveValue('4242 4242 4242 4241')
    await user.type(screen.getByRole('textbox', { name: 'Nombre en la tarjeta' }), 'Ana Perez')
    await user.type(screen.getByRole('textbox', { name: 'Vencimiento (MM/AA)' }), '1230')
    await user.type(screen.getByRole('textbox', { name: 'CVC' }), '123')

    const pay = screen.getByRole('button', { name: /^Pagar/ })
    await user.click(pay)
    expect(screen.getByText('El número de tarjeta no es válido.')).toBeInTheDocument()

    await user.clear(number)
    await user.type(number, '4242424242424242')
    expect(screen.getByText('Tarjeta Visa detectada')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^Pagar/ }))

    expect(await screen.findByRole('heading', { level: 1, name: '¡Gracias por tu pedido!' }, { timeout: 3000 })).toBeInTheDocument()

    const [order] = useOrdersStore.getState().orders
    expect(order.id).toMatch(/^GH-\d{6}-[A-Z0-9]{4}$/)
    expect(order.payment).toEqual({ brand: 'visa', last4: '4242' })
    expect(order.shippingMethod).toBe('express')
    expect(order.totals.total).toBe(54900 + 76900 + 3000 + 22000)
    expect(localStorage.getItem(ORDERS_STORAGE_KEY)).not.toContain('4242424242424242')
    expect(useCartStore.getState().lines).toEqual([])

    const summary = screen.getByRole('region', { name: 'Número de pedido' })
    expect(within(summary).getByText(order.id)).toBeInTheDocument()
    expect(screen.getByText(/Visa terminada en 4242/)).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Ver mis pedidos' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Mis pedidos' })).toBeInTheDocument()
    expect(screen.getByText(order.id)).toBeInTheDocument()
  }, 30000)

  it('shows an empty state when the bag is empty', async () => {
    useCartStore.getState().clear()
    renderApp('/checkout')
    expect(await screen.findByRole('heading', { name: 'No hay nada para pagar' })).toBeInTheDocument()
  })
})
