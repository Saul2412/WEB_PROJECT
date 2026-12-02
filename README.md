# CampusPlay — Préstamo de material deportivo

Sistema web para gestionar el préstamo de material deportivo universitario.
Frontend en **React 19 + Vite + React Router 7** que consume una API REST con JWT.

## Capturas

| Login | Registro |
|---|---|
| ![Login](docs/img/login.jpg) | ![Registro](docs/img/register.jpg) |

## Roles

| Rol | Pantallas |
|---|---|
| `USER` | Inventario, Mis préstamos |
| `ADMIN` | Panel de control (altas, recepción, usuarios) |

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # servir el build
npm run lint     # oxlint
```

## Variables de entorno

Crear un `.env` en la raíz (no se versiona):

```env
VITE_API_URL=https://<host>/api
VITE_API_APP_TOKEN=<token de aplicación>
```

## Arquitectura

```
src/
├── components/   # AssignModal, NotesModal, ui/ (Navbar, ProtectedRoute, MaterialCard)
├── context/      # AuthContext (sesión, rol, login/logout)
├── pages/        # Login, Register, Inventario, MisPrestamos, AdminPanel, PaginaNotFound
├── services/     # apiClient (doble JWT) + Auth/Material/Prestamo/Usuario
└── utils/        # constants, helpers
```

El cliente `apiClient` envía `x-api-token` (token de aplicación) y `Authorization: Bearer`
(token del usuario), y centraliza el manejo de `401`, `403`, `404` y `500`.

## Ramas y sprints

| Rama | Contenido |
|---|---|
| `main` | Versión estable |
| `develop` | Integración |
| `feature/sprint_1` | Base, autenticación y seguridad |
| `feature/sprint_2` | Inventario y préstamos |
| `feature/sprint_3` | Panel admin, calidad y entrega |

Planificación completa: [`docs/SPRINTS.md`](docs/SPRINTS.md)

- [Sprint 1 — Base, autenticación y seguridad](docs/sprint-1.md)
- [Sprint 2 — Inventario y préstamos](docs/sprint-2.md)
- [Sprint 3 — Panel admin, calidad y entrega](docs/sprint-3.md)
