# API consumida

Todas las peticiones pasan por `src/services/apiClient.js`, que agrega:

```
Content-Type: application/json
x-api-token: <VITE_API_APP_TOKEN>
Authorization: Bearer <token del usuario>
```

Base URL: `VITE_API_URL`.

## Autenticación — `AuthService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| POST | `/api/auth/login` | `{ email, password }` | Devuelve `{ token, user }` |
| POST | `/api/auth/register` | `{ nombre, matricula, email, password }` | Crea la cuenta (`409` si ya existe) |
| GET | `/api/auth/me` | — | Perfil del usuario autenticado |

## Materiales — `MaterialService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| GET | `/api/sports/items?deporte=&disponible=` | — | Lista el catálogo |
| GET | `/api/sports/items/:id` | — | Detalle de un artículo |
| POST | `/api/sports/items` | `{ codigo, nombre, deporte, estadoFisico, cantidadTotal }` | Alta de material |
| PATCH | `/api/sports/items/:id` | `{ estadoFisico, cantidadTotal }` | Edición |
| DELETE | `/api/sports/items/:id` | — | Baja de material |

## Préstamos — `PrestamoService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| GET | `/api/sports/loans` | — | Préstamos (activos e historial según rol) |
| POST | `/api/sports/loans` | `{ itemId, cantidad, canchaOActividad }` | Solicitar préstamo |
| PATCH | `/api/sports/loans/:id/return` | `{ estadoDevolucion, notas }` | Registrar devolución |

## Usuarios — `UsuarioService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| GET | `/api/auth/me` | — | Perfil propio |
| PUT | `/usuarios/perfil` | `{ nombre, ... }` | Actualizar perfil |
| GET | `/api/users` | — | Listado de usuarios (admin) |
| PATCH | `/api/users/:id/role` | `{ rol }` | Cambiar rol |
| PATCH | `/api/users/:id/status` | `{ activo }` | Baja / reactivación |

## Manejo de errores

| Código | Comportamiento en el cliente |
|---|---|
| `401` | Limpia sesión y redirige a `/Login` (excepto en login/registro) |
| `403` | Mensaje "Acceso denegado" |
| `404` | Mensaje "Recurso no encontrado" |
| `409` | Registro: mensaje específico por matrícula o correo duplicado |
| `500` | Mensaje "Error interno del servidor" |
| Error de red | Se propaga el mensaje al componente para mostrarlo |
