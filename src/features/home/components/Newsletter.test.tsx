import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Newsletter } from './Newsletter'

describe('Newsletter', () => {
  it('requires an email', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }))
    expect(screen.getByRole('textbox', { name: 'Correo electrónico' })).toHaveAccessibleDescription(/obligatorio/)
    expect(screen.getByRole('textbox', { name: 'Correo electrónico' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('rejects invalid emails', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByRole('textbox', { name: 'Correo electrónico' }), 'ana@')
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }))
    expect(screen.getByText(/Escribe un correo válido/)).toBeInTheDocument()
  })

  it('shows a success state without any network request', async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByRole('textbox', { name: 'Correo electrónico' }), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }))
    expect(screen.getByRole('status')).toHaveTextContent(/¡Listo!/)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })
})
