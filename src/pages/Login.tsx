import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, Link } from 'wouter'
import { useAuth } from '../domain/auth'
import { AuthShell, Button, FormField } from '../ui'

export default function Login() {
  const { login } = useAuth()
  const [, navigate] = useLocation()
  const [email, setEmail] = useState('coordinador@syncpass.cl')
  const [password, setPassword] = useState('Coord.2026')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email.trim(), password)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell>
      <header>
        <p className="eyebrow">CITT · Acreditación de talleres</p>
        <h1>SyncPass</h1>
        <p className="muted">Panel de coordinación de proyectos, eventos y asistencia.</p>
      </header>

      <form onSubmit={onSubmit} className="stack">
        <FormField
          label="Correo"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="username"
          required
        />
        <FormField
          label="Contraseña"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        {error && <p className="error">{error}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </form>

      <footer className="muted small">
        Demo local: coordinador@syncpass.cl / Coord.2026 · monitor@syncpass.cl / Monitor.2026 ·
        asistente@syncpass.cl / Asist.2026
        <br />
        ¿No tienes cuenta? <Link href="/registro">Crear cuenta</Link>
      </footer>
    </AuthShell>
  )
}
