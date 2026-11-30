import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'wouter'
import { api } from '../api'

export default function Registro() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (password.length < 8) {
      setError('La clave debe tener al menos 8 caracteres.')
      return
    }
    setLoading(true)
    try {
      await api.registroPublico({ nombre: nombre.trim(), email: email.trim(), password })
      setCreated(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear la cuenta')
    } finally {
      setLoading(false)
    }
  }

  if (created) {
    return (
      <main className="auth-shell">
        <section className="card auth-card">
          <header>
            <p className="eyebrow">CITT · Acreditación de talleres</p>
            <h1>Cuenta creada</h1>
          </header>
          <p className="muted">
            Tu cuenta de <strong>Asistente</strong> quedó lista. Abre la app SyncPass e inicia
            sesión con <strong>{email}</strong> para ver tu QR de identidad y tus participaciones.
          </p>
          <Link className="button" href="/login">
            Volver al login
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="auth-shell">
      <section className="card auth-card">
        <header>
          <p className="eyebrow">CITT · Acreditación de talleres</p>
          <h1>Crear cuenta</h1>
          <p className="muted">Regístrate como Asistente para mostrar tu QR en los talleres.</p>
        </header>

        <form onSubmit={onSubmit} className="stack">
          <label>
            Nombre
            <input
              type="text"
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
              autoComplete="name"
              required
              maxLength={120}
            />
          </label>

          <label>
            Correo
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            Clave
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <footer className="muted small">
          ¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link>
        </footer>
      </section>
    </main>
  )
}
