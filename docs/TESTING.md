# Pruebas y cobertura — panel React

Verificación del panel: **25 pruebas unitarias** con Vitest y React Testing Library sobre `jsdom`, sin navegador real. La rúbrica exige **≥ 30 % de cobertura** y el resultado actual es **55,29 % de líneas**; los umbrales están configurados en `vitest.config.ts`.

## 1. Resumen

| Métrica | Resultado |
| --- | --- |
| Pruebas | **25**, 0 fallos, 9 archivos |
| Duración | 19,33 s |
| Sentencias | 54,61 % (225/412) |
| Ramas | 48,22 % (122/253) |
| Funciones | 47,33 % (71/150) |
| Líneas | **55,29 %** (214/387) |
| Meta de la rúbrica | ≥ 30 % en las cuatro métricas |

Fuente: `coverage/coverage-summary.json` (4 de diciembre de 2026, 18:16).

## 2. Pruebas por archivo

| Capa | Archivo | Pruebas | Qué cubre |
| --- | --- | --- | --- |
| Lógica | `src/auth.test.ts` | 2 | Decodificación de sesión y expiración |
| Lógica | `src/catalogo.test.ts` | 4 | Filtros, cupos y reglas del catálogo |
| Componentes | `src/components/Nav.test.tsx` | 2 | Navegación por rol y logout |
| Páginas | `src/pages/Dashboard.test.tsx` | 2 | Totales y estado de carga |
| Páginas | `src/pages/Login.test.tsx` | 4 | Credenciales, error y guardado |
| Páginas | `src/pages/Proyectos.test.tsx` | 4 | Tabla, formulario y permisos |
| Páginas | `src/pages/Eventos.test.tsx` | 2 | Evento, cupos y acciones |
| Páginas | `src/pages/Registro.test.tsx` | 3 | Alta, correo repetido y clave corta |
| Páginas | `src/pages/Usuarios.test.tsx` | 2 | Lista y acciones de Coordinador |

Total: **25 pruebas** en 9 archivos. Páginas 17, lógica 6, componentes 2.

## 3. Cobertura por área

| Área | Líneas | Cobertura |
| --- | --- | --- |
| `src/pages/Registro.tsx` | 100 % | Completa |
| `src/pages/Dashboard.tsx` | 100 % | Completa |
| `src/pages/Login.tsx` | 88,23 % | Alta |
| `src/data/api.ts` | 66,66 % | Media |
| `src/domain/auth.tsx` | 76,92 % | Media-alta |
| `src/domain/catalogo.ts` | 45,90 % | Media |
| `src/pages/Usuarios.tsx` | 48,78 % | Media |
| `src/pages/Eventos.tsx` | 43,90 % | Media |
| `src/pages/Proyectos.tsx` | 37,73 % | Media |
| `src/ui/*` | 87,5-100 % | Alta |
| `src/app/App.tsx` | 0 % | Sin montar en tests |

El total ponderado es 55,29 % de líneas. `App.tsx` queda fuera porque los tests montan páginas con rutas simuladas.

## 4. Cómo regenerar

```bash
npm run test:coverage
```

Reportes:

- HTML: `coverage/index.html`
- JSON: `coverage/coverage-summary.json`
- LCOV: `coverage/lcov.info`

Los umbrales viven en `vitest.config.ts` (líneas 21-25): 30 % para sentencias, ramas, funciones y líneas. Si el resultado baja de 30 %, el comando falla.

## 5. Evidencia y límites

- Captura del reporte de cobertura: `docs/assets/coverage-web.png`.
- Los tests corren en `jsdom` con `fetch` simulado; no abren navegador.
- No incluidas: E2E de navegador (Playwright/Cypress), pruebas visuales y accesibilidad automatizada. Backlog declarado en `docs/MOCKUPS.md`.