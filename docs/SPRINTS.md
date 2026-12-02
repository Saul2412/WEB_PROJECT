# Plan de Sprints — CampusPlay (WEB_PROJECT)

Proyecto: sistema web de préstamo de material deportivo universitario.
Stack: **React 19 + Vite + React Router 7**, API REST con JWT (doble token), roles `ADMIN` / `USER`.

El proyecto se divide en **3 sprints** de 2 semanas cada uno (6 semanas).

| Sprint | Tema | Semanas | Rama | Estado |
|---|---|---|---|---|
| 1 | Base, autenticación y seguridad | 1–2 | `feature/sprint_1` | Implementado |
| 2 | Inventario y préstamos (usuario) | 3–4 | `feature/sprint_2` | Implementado |
| 3 | Panel admin, calidad y entrega | 5–6 | `feature/sprint_3` | Parcial |

## Arquitectura actual

```
src/
├── components/
│   ├── AssignModal.jsx        # Modal para solicitar un préstamo
│   ├── NotesModal.jsx         # Modal de notas en la devolución
│   ├── styles/                # CSS de componentes
│   └── ui/
│       ├── MaterialCard.jsx
│       ├── Navbar.jsx
│       └── ProtectedRoute.jsx # Guard de rutas por rol
├── context/AuthContext.jsx    # Sesión, rol, login/logout
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Inventario.jsx         # Catálogo del usuario
│   ├── MisPrestamos.jsx       # Préstamos del usuario
│   ├── AdminPanel.jsx         # Altas, recepción y usuarios
│   └── PaginaNotFound.jsx
├── services/
│   ├── apiClient.js           # fetch + x-api-token + Bearer + manejo 401/403/404/500
│   └── index.js               # AuthService, MaterialService, PrestamoService, UsuarioService
└── utils/
    ├── constants.js           # ROLES, ROUTES, STORAGE_KEYS, categorías
    └── helpers.js             # formatDate, formatCurrency, etc.
```

## Backlog

| ID | Historia | Sprint | Prioridad | Estado |
|---|---|---|---|---|
| HU-01 | Proyecto base con Vite, React y lint | 1 | Alta | Hecho |
| HU-02 | Cliente HTTP centralizado con doble JWT y manejo de errores | 1 | Alta | Hecho |
| HU-03 | Login y registro de usuarios | 1 | Alta | Hecho |
| HU-04 | Sesión persistente y rutas protegidas por rol | 1 | Alta | Hecho |
| HU-05 | Catálogo de material con búsqueda, filtros y stock | 2 | Alta | Hecho |
| HU-06 | Solicitar préstamo con cantidad y cancha/actividad | 2 | Alta | Hecho |
| HU-07 | Ver mis préstamos (activos e historial) | 2 | Alta | Hecho |
| HU-08 | Alta y edición de materiales (admin) | 3 | Alta | Hecho |
| HU-09 | Recepción de material con estado bueno/dañado y notas | 3 | Alta | Hecho |
| HU-10 | Gestión de usuarios: rol y baja/reactivación | 3 | Media | Hecho |
| HU-11 | Diseño responsive y accesibilidad | 3 | Media | Parcial |
| HU-12 | Pruebas automatizadas | 3 | Media | Pendiente |
| HU-13 | Build y despliegue en producción | 3 | Alta | Parcial |
| HU-14 | Documentación y demo final | 3 | Alta | Pendiente |

## Flujo de trabajo

```
main      ──●────────────────────●──────────────●──▶  releases
             \                  /              /
develop   ────●────●────●──────●────●────●────●───▶  integración
               \      /        \      /
feature/sprint_1 ●───●          feature/sprint_2 ...
```

- Desarrollo en `feature/sprint_N`.
- Cierre de sprint: Pull Request a `develop`.
- `main` recibe merge solo con el sprint validado; release final `v1.0.0`.

## Definición de Terminado (DoD)

- [ ] Código en su rama `feature/sprint_N` y fusionado en `develop`
- [ ] `npm run lint` sin errores
- [ ] `npm run build` compila
- [ ] Criterios de aceptación verificados contra la API real
- [ ] Documentación actualizada
- [ ] Demo revisada en el cierre del sprint

## Historial de entrega

Cada sprint tiene su rama y su commit, de modo que se puede revisar el avance del proyecto:

| Rama | Commit | Contenido |
|---|---|---|
| `feature/sprint_1` | `feat(sprint-1)` | Base, cliente HTTP, autenticación y rutas protegidas |
| `feature/sprint_2` | `feat(sprint-2)` | Inventario, solicitud de préstamo y mis préstamos |
| `feature/sprint_3` | `feat(sprint-3)` | Panel admin, recepción, calidad y despliegue |

`develop` contiene la integración de los tres sprints y `main` la versión estable
etiquetada como `v1.0.0`.

## Detalle

- [Sprint 1 — Base, autenticación y seguridad](sprint-1.md)
- [Sprint 2 — Inventario y préstamos](sprint-2.md)
- [Sprint 3 — Panel admin, calidad y entrega](sprint-3.md)
