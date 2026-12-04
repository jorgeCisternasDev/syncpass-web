import { Button, Group } from '@mantine/core'
import { useLocation } from 'wouter'
import { useAuth } from '../../domain/auth'

export default function Nav() {
  const { hasRole, logout } = useAuth()
  const [, navigate] = useLocation()

  async function salir() {
    await logout()
    navigate('/login')
  }

  return (
    <Group gap="xs" component="nav" aria-label="Navegación principal">
      <Button variant="subtle" size="sm" onClick={() => navigate('/')}>Inicio</Button>
      <Button variant="subtle" size="sm" onClick={() => navigate('/proyectos')}>Proyectos</Button>
      <Button variant="subtle" size="sm" onClick={() => navigate('/eventos')}>Eventos</Button>
      {hasRole('Coordinador') && (
        <Button variant="subtle" size="sm" onClick={() => navigate('/usuarios')}>Usuarios</Button>
      )}
      <Button variant="subtle" size="sm" onClick={salir}>Salir</Button>
    </Group>
  )
}
