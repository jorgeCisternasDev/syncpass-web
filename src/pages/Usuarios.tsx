import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../data/api'
import type { Usuario } from '../data/api'
import { useAuth } from '../domain/auth'
import { AppShell, Button, Card, DataTable, FormField, Select } from '../ui'

const ROLES = ['Coordinador', 'Monitor', 'Asistente']

export default function Usuarios() {
  const { hasRole } = useAuth()
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  const [email, setEmail] = useState('')
  const [nombre, setNombre] = useState('')
  const [password, setPassword] = useState('')
  const [rol, setRol] = useState('Asistente')

  const cargar = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setUsuarios(await api.usuarios())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo cargar la lista')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void cargar()
  }, [cargar])

  async function accion(mensaje: string, fn: () => Promise<unknown>) {
    setFeedback(null)
    setError(null)
    try {
      await fn()
      setFeedback(mensaje)
      await cargar()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'La operación falló')
    }
  }

  async function onCrear(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await accion('Usuario creado', async () => {
      await api.registrar({ email: email.trim(), password, nombre: nombre.trim(), roles: [rol] })
      setEmail('')
      setNombre('')
      setPassword('')
    })
  }

  return (
    <AppShell eyebrow="Administración" title="Usuarios">
      {error && <p className="error">{error}</p>}
      {feedback && <p className="ok">{feedback}</p>}

      <Card>
        <h2>Alta de usuario</h2>
        {hasRole('Coordinador') ? (
          <form className="form-grid" onSubmit={onCrear}>
            <FormField label="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            <FormField label="Correo" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <FormField label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
            <Select label="Rol" data={ROLES} value={rol} onChange={(e) => setRol(e.target.value)} />
            <Button type="submit">Crear usuario</Button>
          </form>
        ) : (
          <p className="muted">Solo el rol Coordinador puede administrar usuarios.</p>
        )}
      </Card>

      <Card>
        <h2>Usuarios registrados</h2>
        {loading ? (
          <p className="muted">Cargando…</p>
        ) : (
          <div className="table-wrap">
            <DataTable headers={['Nombre', 'Correo', 'Roles', 'Estado', '']}>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.nombre}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.roles.join(', ')}</td>
                  <td>{usuario.activo ? 'Activo' : 'De baja'}</td>
                  <td className="row">
                    <Button
                      variant="subtle"
                      size="xs"
                      onClick={() =>
                        accion(usuario.activo ? 'Usuario dado de baja' : 'Usuario reactivado', () =>
                          usuario.activo ? api.darDeBaja(usuario.id) : api.darDeAlta(usuario.id),
                        )
                      }
                    >
                      {usuario.activo ? 'Dar de baja' : 'Reactivar'}
                    </Button>
                    <Button
                      variant="subtle"
                      color="red"
                      size="xs"
                      onClick={() => accion('Usuario eliminado', () => api.eliminar(usuario.id))}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </DataTable>
          </div>
        )}
      </Card>
    </AppShell>
  )
}
