import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Registro from './Registro'
import { jsonResponse, renderWithAuth } from '../test/helpers'

describe('Registro', () => {
  it('crea la cuenta y muestra la confirmación', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        accessToken: 'access-ficticio',
        idToken: 'id-ficticio',
        refreshToken: 'refresh-ficticio',
        expiresIn: 3600,
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderWithAuth(<Registro />, { session: false })
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana Demo')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@test.cl')
    await userEvent.type(screen.getByLabelText('Clave'), 'Clave.2026')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('Cuenta creada')).toBeInTheDocument()
    expect(screen.getByText('ana@test.cl')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/auth/registro-publico'),
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('muestra el mensaje del servidor si el correo ya existe', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({ message: 'Ya existe un usuario registrado con ese email' }, 409),
      ),
    )

    renderWithAuth(<Registro />, { session: false })
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana Demo')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@test.cl')
    await userEvent.type(screen.getByLabelText('Clave'), 'Clave.2026')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(
      await screen.findByText('Ya existe un usuario registrado con ese email'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Crear cuenta' })).toBeEnabled()
  })

  it('rechaza una clave corta antes de llamar a la API', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    renderWithAuth(<Registro />, { session: false })
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana Demo')
    await userEvent.type(screen.getByLabelText('Correo'), 'ana@test.cl')
    await userEvent.type(screen.getByLabelText('Clave'), 'corta')
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText('La clave debe tener al menos 8 caracteres.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
