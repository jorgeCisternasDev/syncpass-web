# Pruebas y cobertura — panel web

## Suites

```powershell
npm test
npm run build
npm run test:coverage
```

| Comando | Resultado |
| --- | --- |
| `npm test` | **25 pruebas, 0 fallos** (9 archivos) |
| `npm run build` | `tsc --noEmit` + Vite OK |
| `npm run test:coverage` | **55,29 % de líneas**, umbral 30 % |

## Cobertura

| Métrica | Cubierto / total | Porcentaje |
| --- | --- | --- |
| Sentencias | 225 / 412 | **54,61 %** |
| Ramas | 122 / 253 | **48,22 %** |
| Funciones | 71 / 150 | **47,33 %** |
| Líneas | 214 / 387 | **55,29 %** |

Umbral de 30 % configurado en `vitest.config.ts`; la corrida pasa.

| Archivo | Líneas |
| --- | --- |
| `src/app/App.tsx` | 0 % (compone rutas; se prueba vía guard) |
| `src/data/api.ts` | 66,66 % |
| `src/domain/auth.tsx` | 76,92 % |
| `src/domain/catalogo.ts` | 45,9 % |
| `src/pages/Dashboard.tsx` | 100 % |
| `src/pages/Eventos.tsx` | 43,9 % |
| `src/pages/Login.tsx` | 88,23 % |
| `src/pages/Proyectos.tsx` | 37,73 % |
| `src/pages/Registro.tsx` | 100 % |
| `src/pages/Usuarios.tsx` | 48,78 % |
| `src/ui/atoms/Badge.tsx` | 0 % |
| `src/ui/organisms/Nav.tsx` | 33,33 % |

Reportes: `coverage/index.html` y `coverage/coverage-summary.json`. Se excluyen `src/main.tsx`, los `*.test.*` y `src/test/**`.

## Qué cubren

- Login válido, credenciales inválidas, error de servidor y estado de carga.
- Dashboard con totales y estado de carga.
- Proyectos: lista vacía, lista con datos, acciones de Coordinador y guard de Monitor.
- Usuarios: alta y lista para Coordinador; sin alta para Monitor.
- Eventos: sin proyectos, lista y acciones.
- Menú por rol y validaciones de catálogo.

## Límites

- No hay end-to-end de navegador (Playwright/Cypress).
- No se mide cobertura de la API ni de la app; el consolidado está en el repo de la API.
- `npm install` reporta vulnerabilidades de desarrollo; no se aplicó `audit fix --force`.

Consolidado: [pruebas-cobertura.md](https://github.com/jorgeCisternasDev/syncpass-api/blob/main/docs/pruebas-cobertura.md).
