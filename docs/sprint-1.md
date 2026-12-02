# Sprint 1 — Base, autenticación y seguridad

**Duración:** Semanas 1–2
**Rama:** `feature/sprint_1`
**Objetivo:** dejar el proyecto corriendo con routing, sesión persistente, cliente HTTP con doble JWT y rutas protegidas por rol.

## Alcance

Infraestructura del frontend y acceso al sistema. No incluye catálogo ni préstamos.

## Historias de usuario

### HU-01 — Proyecto base
> Como desarrollador quiero el proyecto configurado para trabajar sin fricción.

**Criterios de aceptación**
- `npm install` + `npm run dev` funcionan desde cero.
- `npm run build` genera `dist/`.
- `npm run lint` pasa sin errores.
- `.env` con `VITE_API_URL` y `VITE_API_APP_TOKEN`, y `.gitignore` que lo excluye.

**Tareas**
- [x] Proyecto Vite + React 19.
- [x] `react-router-dom` instalado.
- [x] Estructura `components/`, `pages/`, `services/`, `utils/`, `context/`.
- [x] `.env` con las variables de la API.

### HU-02 — Cliente HTTP centralizado
> Como desarrollador quiero un único cliente HTTP que maneje tokens y errores.

**Criterios de aceptación**
- Todas las llamadas pasan por `apiClient`.
- Envía `x-api-token` (token de app) y `Authorization: Bearer` (token de usuario).
- Un `401` en endpoint protegido limpia la sesión y redirige a `/Login`.
- Un `401` en login/registro devuelve la respuesta para mostrar el error real.
- `403`, `404` y `500` producen mensajes claros.

**Tareas**
- [x] `services/apiClient.js` con `fetch` y headers.
- [x] `setAuthToken` / `clearAuthToken` (localStorage y sessionStorage).
- [x] Manejo de 401/403/404/500.
- [x] `services/index.js` con `AuthService`, `MaterialService`, `PrestamoService`, `UsuarioService`.

### HU-03 — Login y registro
> Como usuario quiero crear mi cuenta e iniciar sesión.

**Criterios de aceptación**
- Login con correo y contraseña, con validación y mensajes de error de la API.
- Registro con nombre, matrícula, correo, carrera y contraseña.
- Al registrarse, redirige al login con aviso de cuenta creada.
- El botón se deshabilita mientras envía.

**Tareas**
- [x] `pages/Login.jsx` con redirección automática según rol.
- [x] `pages/Register.jsx`.
- [x] Mensajes de error y éxito accesibles (`role="alert"`, `role="status"`).

### HU-04 — Sesión persistente y rutas protegidas
> Como sistema quiero que cada rol vea solo lo que le corresponde.

**Criterios de aceptación**
- La sesión sobrevive a recargar la página.
- Sin sesión, cualquier ruta privada redirige a `/Login`.
- `USER` no puede entrar a `/AdminPanel` y `ADMIN` no puede entrar a `/Inventario` (redirigen a su pantalla).
- Cerrar sesión limpia tokens y usuario.

**Tareas**
- [x] `context/AuthContext.jsx` (user, role, loading, login, logout).
- [x] `components/ui/ProtectedRoute.jsx` con `allowedRoles`.
- [x] `App.jsx` con rutas por rol y `PaginaNotFound`.
- [x] Logout en el sidebar de cada pantalla.

## Entregables

- Login/registro funcionando contra la API.
- Sesión persistente y rutas protegidas por rol.
- Cliente HTTP único con manejo de errores.

## Demo del sprint

Registro de cuenta → login → redirección según rol → intento de acceso cruzado a una ruta del otro rol → logout.
