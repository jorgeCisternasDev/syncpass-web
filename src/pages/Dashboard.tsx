import { useEffect, useState } from 'react'
import { api } from '../data/api'
import { useAuth } from '../domain/auth'
import { AppShell, Card, StatCard } from '../ui'

interface Resumen {
  usuarios: number
  eventos: number
  asistencias: number
  encuestas: number
}

export default function Dashboard() {
  const { user } = useAuth()
  const [resumen, setResumen] = useState<Resumen | null>(null)

  useEffect(() => {
    api.resumen().then(setResumen).catch(() => setResumen(null))
  }, [])

  return (
    <AppShell eyebrow="SyncPass" title={`Hola, ${user?.nombre || user?.email}`}>
      <section className="grid">
        <Card>
          <p className="eyebrow">Rol activo</p>
          <h2>{user?.roles?.join(' · ') || 'Sin rol'}</h2>
          <p className="muted">
            El rol viaja en el JWT y el backend lo valida en cada endpoint protegido.
          </p>
        </Card>

        <StatCard
          label="Asistencias"
          value={resumen ? resumen.asistencias : '—'}
          detail="Recibidas desde la app móvil en /api/sync/lote, sin duplicados."
        />
        <StatCard
          label="Encuestas"
          value={resumen ? resumen.encuestas : '—'}
          detail="Una respuesta por evento y usuario."
        />
        <StatCard
          label="Eventos"
          value={resumen ? resumen.eventos : '—'}
          detail={resumen ? `${resumen.usuarios} usuarios registrados` : 'Cargando…'}
        />
      </section>
    </AppShell>
  )
}
