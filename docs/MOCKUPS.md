# Vistas y mockups — panel React

Inventario de las vistas del panel, con su estado real y su trazabilidad al código. El panel en vivo es la fuente visual; las capturas de respaldo viven en el repo de la API (`docs/assets`).

## Rutas

```mermaid
flowchart LR
    login["/login"] --> dashboard["/"]
    registro["/registro"] --> login
    dashboard --> usuarios["/usuarios<br/>Coordinador"]
    dashboard --> proyectos["/proyectos"]
    dashboard --> eventos["/eventos"]
```

## Vistas

| Vista | Ruta | Fuente | Estado | Qué muestra |
| --- | --- | --- | --- | --- |
| Login | `/login` | `src/pages/Login.tsx` | Implementada | Correo, contraseña y error del servidor. |
| Registro | `/registro` | `src/pages/Registro.tsx` | Implementada | Nombre, correo y clave; crea Asistente. |
| Dashboard | `/` | `src/pages/Dashboard.tsx` | Implementada | Rol, asistencias, encuestas, eventos y usuarios. |
| Usuarios | `/usuarios` | `src/pages/Usuarios.tsx` | Implementada | Lista, alta, baja y reactivación; Coordinador. |
| Proyectos | `/proyectos` | `src/pages/Proyectos.tsx` | Implementada | Tabla y formulario; escritura Coordinador. |
| Eventos | `/eventos` | `src/pages/Eventos.tsx` | Implementada | Proyectos, eventos, cupos y formulario. |

**Trazabilidad:** cada vista usa `src/app/App.tsx` (wouter + Guard), `src/ui/*` (Atomic Design + Mantine) y `src/data/api.ts` (request tipado). Tests: 25/25, 55,3 % de líneas.

## Implementado vs backlog

| Pieza | Implementado | Backlog declarado |
| --- | --- | --- |
| Vistas | 6/6 con roles, Mantine y Atomic Design | Reportes exportables y analítica histórica. |
| Sesión | JWT, guard por rol y logout | Recuperación de contraseña y 2FA. |
| Datos | Dashboard, usuarios, proyectos y eventos | Filtros avanzados y paginación. |
| Testing | 25 tests, 9 archivos, 55,3 % líneas | E2E de navegador (Playwright/Cypress). |
| Accesibilidad | Controles Mantine, labels y foco | Auditoría WCAG completa. |

## Cómo se presentan

- **En vivo:** el panel se muestra desde la URL pública (API o gateway). El login y el dashboard son la primera prueba.
- **Respaldo:** capturas de dashboard y proyectos en el repo de la API.
- **Mockups:** este documento es el inventario; cada fila apunta a la página y a su fuente.