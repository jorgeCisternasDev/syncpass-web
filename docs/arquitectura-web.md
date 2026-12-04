# Arquitectura — panel web

El panel es el cliente de escritorio de SyncPass: consume la API y aplica un guard de UI por rol. La autorización real vive en la API.

## Contexto (C1)

```mermaid
flowchart LR
  subgraph actores["Usuarios del caso"]
    coordinador["Docente / Coordinador<br/>gestiona usuarios, proyectos y eventos"]
    monitor["Estudiante / Monitor<br/>consulta catalogo y dashboard"]
  end

  subgraph syncpass["SyncPass"]
    web["Panel web<br/>React 19 + TypeScript + Vite"]
    api["API REST<br/>Spring Boot 4.1 / Java 21"]
    db[("Base central<br/>H2 / PostgreSQL")]
  end

  coordinador -->|HTTPS| web
  monitor -->|HTTPS| web
  web -->|"JSON / Bearer JWT"| api
  api -->|JPA| db
```

## Contenedores (C2)

```mermaid
flowchart LR
  subgraph web["Panel web"]
    app["app/App.tsx<br/>rutas y guard"]
    auth["domain/auth.tsx<br/>sesion y rol"]
    domain["domain/catalogo.ts<br/>reglas y formularios"]
    apiClient["data/api.ts<br/>cliente HTTP"]
    ui["ui/atoms · molecules<br/>organisms · templates<br/>Mantine 9"]
    pages["pages<br/>Login, Dashboard,<br/>Usuarios, Proyectos, Eventos"]
  end
  api["API REST"]
  storage[("localStorage<br/>accessToken y refreshToken")]

  app --> auth
  auth --> storage
  pages --> ui
  pages --> domain
  domain --> apiClient
  ui --> pages
  apiClient -->|"Bearer JWT"| api
```

## Piezas

| Archivo | Responsabilidad |
| --- | --- |
| `src/app/App.tsx` | Rutas con `wouter` y `Guard` que redirige sin sesión o sin rol |
| `src/domain/auth.tsx` | `AuthProvider`, decodifica el JWT y expone `user`, `hasRole` y `login/logout` |
| `src/data/api.ts` | Cliente `fetch`, tipos del contrato y manejo de errores |
| `src/ui/*` | Atomic Design: átomos, moléculas, organismos y plantillas sobre Mantine 9 |
| `src/domain/catalogo.ts` | Validaciones y conversión de formularios |
| `src/pages/Login.tsx` | Formulario y estados de carga/error |
| `src/pages/Dashboard.tsx` | Totales de la API |
| `src/pages/Usuarios.tsx` | Alta, baja, alta de nuevo y eliminación (Coordinador) |
| `src/pages/Proyectos.tsx` | CRUD de proyectos (escritura solo Coordinador) |
| `src/pages/Eventos.tsx` | CRUD de eventos por proyecto (escritura solo Coordinador) |


## Capas y Atomic Design

- **Capa de datos:** `src/data/api.ts`.
- **Capa de dominio:** `src/domain/auth.tsx` y `src/domain/catalogo.ts`.
- **Capa de UI:** `src/ui/atoms` (Mantine), `molecules`, `organisms` y `templates`.
- **Pantallas:** `src/pages`; **aplicación:** `src/app`.
- **UI lib:** Mantine 9; el layout mantiene el CSS propio del panel.

## Sesión y roles

1. `POST /api/auth/login` devuelve `accessToken`, `idToken` y `refreshToken`.
2. Los tokens se guardan en `localStorage`.
3. El rol se lee del JWT (`roles` o `cognito:groups`).
4. Cada request lleva `Authorization: Bearer`.
5. `Guard` redirige a `/login` sin sesión y a `/` si falta el rol.

El guard no es seguridad: un Monitor que llame la API recibe `403`.

## Contrato que consume

Los endpoints y el detalle de permisos están en el repo de la API:

- [Arquitectura del sistema](https://github.com/jorgeCisternasDev/syncpass-api/blob/main/docs/arquitectura.md)
- [Roles y permisos](https://github.com/jorgeCisternasDev/syncpass-api/blob/main/docs/roles-permisos.md)
- [Casos de uso](https://github.com/jorgeCisternasDev/syncpass-api/blob/main/docs/casos-de-uso.md)

Rutas y estados de la interfaz: [vistas-web.md](vistas-web.md).
