import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../../../test/renderApp'

describe('ContactPage', () => {
  it('shows fictional contact details', async () => {
    renderApp('/contact')
    expect(await screen.findAllByText('+57 300 000 0000')).not.toHaveLength(0)
    expect(screen.getAllByText('hola@goodheart.example').length).toBeGreaterThan(0)
  })

  it('validates the form and shows a success state', async () => {
    const { user } = renderApp('/contact')
    await user.click(await screen.findByRole('button', { name: 'Enviar mensaje' }))
    expect(screen.getByRole('textbox', { name: 'Nombre' })).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Cuéntanos un poco más (mínimo 10 caracteres).')).toBeInTheDocument()

    await user.type(screen.getByRole('textbox', { name: 'Nombre' }), 'Laura')
    await user.type(screen.getByRole('textbox', { name: 'Correo electrónico' }), 'laura@example.com')
    await user.type(screen.getByRole('textbox', { name: 'Mensaje' }), '¿Hacen collares personalizados?')
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(await screen.findByText(/¡Mensaje recibido, Laura!/)).toBeInTheDocument()
  })
})
