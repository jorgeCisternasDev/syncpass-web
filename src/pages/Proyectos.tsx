import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '../domain/auth'
import type { Proyecto } from '../data/api'
import {
  borrarProyecto,
  ESTADOS_PROYECTO,
  formatearFecha,
  guardarProyecto,
  listarProyectos,
  proyectoAForm,
  proyectoVacio,
  puedeEditarCatalogo,
} from '../domain/catalogo'
import type { ProyectoForm } from '../domain/catalogo'
import { AppShell, Button, Card, DataTable, FormField, Select, Textarea } from '../ui'

export default function Proyectos() {
  const { user } = useAuth()
  const puedeEditar = puedeEditarCatalogo(user?.roles ?? [])
  const [proyectos, setProyectos] = useState<Proyecto[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [ok, setOk] = useState<string | null>(null)
  const [form, setForm] = useState<ProyectoForm>(proyectoVacio)
  const [editandoId, setEditandoId] = useState<number | null>(null)

  const cargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      setProyectos(await listarProyectos())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron cargar los proyectos')
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    void cargar()
  }, [cargar])

  function actualizar(campo: keyof ProyectoForm, valor: string) {
    setForm((actual) => ({ ...actual, [campo]: valor }))
  }

  function editar(proyecto: Proyecto) {
    setEditandoId(proyecto.proyectoId)
    setForm(proyectoAForm(proyecto))
    setOk(null)
    setError(null)
  }

  function cancelarEdicion() {
    setEditandoId(null)
    setForm(proyectoVacio)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setOk(null)
    try {
      await guardarProyecto(editandoId, form)
      setOk(editandoId == null ? 'Proyecto creado' : 'Proyecto actualizado')
      cancelarEdicion()
      await cargar()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el proyecto')
    }
  }

  async function eliminar(proyecto: Proyecto) {
    if (!window.confirm(`¿Eliminar el proyecto "${proyecto.titulo}"?`)) return
    setError(null)
    setOk(null)
    try {
      await borrarProyecto(proyecto.proyectoId)
      setOk('Proyecto eliminado')
      await cargar()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar el proyecto')
    }
  }

  return (
    <AppShell eyebrow="Catálogo" title="Proyectos">
      {error && <p className="error">{error}</p>}
      {ok && <p className="ok">{ok}</p>}

      {puedeEditar ? (
        <Card>
          <h2>{editandoId == null ? 'Nuevo proyecto' : 'Editar proyecto'}</h2>
          <form className="form-grid" onSubmit={onSubmit}>
            <FormField label="Título" value={form.titulo} onChange={(event) => actualizar('titulo', event.target.value)} required />
            <FormField label="Área temática" value={form.areaTematica} onChange={(event) => actualizar('areaTematica', event.target.value)} required />
            <FormField label="Unidad vecinal" value={form.unidadVecinal} onChange={(event) => actualizar('unidadVecinal', event.target.value)} required />
            <Select
              label="Estado"
              data={ESTADOS_PROYECTO.map((estado) => ({ value: estado, label: estado.replace('_', ' ') }))}
              value={form.estado}
              onChange={(event) => actualizar('estado', event.target.value)}
            />
            <FormField label="Inicio" type="date" value={form.fechaInicio} onChange={(event) => actualizar('fechaInicio', event.target.value)} required />
            <FormField label="Término" type="date" value={form.fechaTermino} onChange={(event) => actualizar('fechaTermino', event.target.value)} required />
            <Textarea
              label="Descripción"
              className="wide"
              value={form.descripcion}
              onChange={(event) => actualizar('descripcion', event.target.value)}
              minRows={3}
              required
            />
            <div className="row form-actions">
              <Button type="submit">{editandoId == null ? 'Crear proyecto' : 'Guardar cambios'}</Button>
              {editandoId != null && (
                <Button type="button" variant="subtle" onClick={cancelarEdicion}>Cancelar</Button>
              )}
            </div>
          </form>
        </Card>
      ) : (
        <p className="muted">Solo el rol Coordinador puede crear, editar o eliminar proyectos.</p>
      )}

      <Card>
        <h2>Proyectos registrados</h2>
        {cargando ? (
          <p className="muted">Cargando…</p>
        ) : proyectos.length === 0 ? (
          <p className="muted">Todavía no hay proyectos.</p>
        ) : (
          <div className="table-wrap">
            <DataTable headers={['Título', 'Área', 'Unidad', 'Inicio', 'Término', 'Estado', ...(puedeEditar ? [''] : [])]}>
              {proyectos.map((proyecto) => (
                <tr key={proyecto.proyectoId}>
                  <td>{proyecto.titulo}</td>
                  <td>{proyecto.areaTematica}</td>
                  <td>{proyecto.unidadVecinal}</td>
                  <td>{formatearFecha(proyecto.fechaInicio)}</td>
                  <td>{formatearFecha(proyecto.fechaTermino)}</td>
                  <td>{proyecto.estado.replace('_', ' ')}</td>
                  {puedeEditar && (
                    <td className="row">
                      <Button variant="subtle" size="xs" onClick={() => editar(proyecto)}>Editar</Button>
                      <Button variant="subtle" color="red" size="xs" onClick={() => void eliminar(proyecto)}>Eliminar</Button>
                    </td>
                  )}
                </tr>
              ))}
            </DataTable>
          </div>
        )}
      </Card>
    </AppShell>
  )
}
