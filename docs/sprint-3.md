# Sprint 3 — Panel admin, calidad y entrega

**Duración:** Semanas 5–6
**Rama:** `feature/sprint_3`
**Objetivo:** completar la operación del administrador (altas, recepción y usuarios), asegurar la calidad y dejar el sistema desplegado y documentado.

## Alcance

Rol `ADMIN`, responsive/accesibilidad, pruebas, build, despliegue y documentación.

## Historias de usuario

### HU-08 — Alta y edición de materiales
> Como administrador quiero registrar y editar el material deportivo.

**Criterios de aceptación**
- Formulario con código, nombre, deporte, estado físico y cantidad total.
- El código y el nombre no se editan al actualizar (solo el resto).
- La lista se ordena y se refresca tras guardar.
- Mensajes de éxito y error visibles.

**Tareas**
- [x] Pestaña "Alta y Edición" en `AdminPanel.jsx`.
- [x] `MaterialService.crear()` y `actualizar()`.
- [x] Estado de edición con cancelación.
- [ ] Confirmación antes de eliminar material (`MaterialService.eliminar` aún sin UI).

### HU-09 — Recepción de material devuelto
> Como administrador quiero recibir el material y registrar si vuelve en buen estado o dañado.

**Criterios de aceptación**
- Lista de préstamos activos con solicitante, cantidad y actividad.
- Botones "Recibir bueno" y "Dañado".
- Modal de notas de recepción (obligatorio si está dañado).
- El préstamo desaparece de activos al confirmar.

**Tareas**
- [x] Pestaña "Recepción" con `PrestamoService.listar()`.
- [x] `components/NotesModal.jsx` con cierre por Escape y overlay.
- [x] `PrestamoService.devolver(id, data)`.
- [x] Bloqueo de envíos duplicados.
- [ ] Refrescar el stock del catálogo tras la devolución.

### HU-10 — Gestión de usuarios
> Como administrador quiero administrar roles y el estado de las cuentas.

**Criterios de aceptación**
- Listado de usuarios con matrícula, nombre, correo, rol y estado.
- Buscador por nombre o matrícula.
- Cambiar rol `USER` ↔ `ADMIN`.
- Dar de baja / reactivar con confirmación.
- No se puede cambiar el rol ni dar de baja a la propia cuenta.

**Tareas**
- [x] Pestaña "Usuarios" con `UsuarioService.listar()`.
- [x] `cambiarRol` y `cambiarEstado`.
- [x] Confirmación en dos pasos para la baja.
- [x] Protección de la propia cuenta.

### HU-11 — Responsive y accesibilidad
> Como usuario quiero usar el sistema en celular y computadora.

**Criterios de aceptación**
- Vistas correctas de 360 px a 1920 px, sin scroll horizontal.
- Contraste y foco de teclado correctos.
- Botones con `aria-label` donde no hay texto.

**Tareas**
- [x] Sidebar fijo y grids adaptativos.
- [x] Modales a pantalla completa en móvil.
- [x] `aria-label` en botones de icono y `aria-hidden` en SVG decorativos.
- [ ] Revisión final en 3 tamaños y corrección de overflow.

### HU-12 — Pruebas automatizadas
> Como equipo queremos verificar los flujos críticos antes de entregar.

**Criterios de aceptación**
- Vitest + Testing Library configurados.
- Pruebas de login, guard de rutas y solicitud de préstamo.
- `npm run test` en verde.

**Tareas**
- [ ] Configurar Vitest + Testing Library.
- [ ] Probar `ProtectedRoute` por rol.
- [ ] Probar el adaptador de materiales y el flujo de préstamo con API simulada.

### HU-13 — Build y despliegue
> Como equipo queremos publicar la aplicación.

**Criterios de aceptación**
- `npm run build` + `npm run preview` funcionan.
- `vercel.json` con rewrites de SPA (`/Inventario`, `/AdminPanel`, etc. no dan 404).
- Variables de entorno configuradas en el hosting.
- URL pública accesible.

**Tareas**
- [x] `dist/` generado y `vercel.json` incluido.
- [ ] Verificar rewrites de SPA en producción.
- [ ] Configurar `VITE_API_URL` y `VITE_API_APP_TOKEN` en Vercel.
- [ ] Desplegar y validar login + préstamo en producción.

### HU-14 — Documentación y demo
> Como equipo queremos entregar el proyecto documentado.

**Criterios de aceptación**
- README con instalación, scripts, variables y arquitectura.
- Documentación de endpoints consumidos.
- Guion de demo y capturas.
- `main` actualizado y etiqueta `v1.0.0`.

**Tareas**
- [ ] README completo (actualmente es el texto genérico de ramas).
- [ ] Documentar endpoints de `AuthService`, `MaterialService`, `PrestamoService`, `UsuarioService`.
- [ ] Guion y capturas de la demo.
- [ ] Merge `feature/sprint_3` → `develop` → `main` y tag `v1.0.0`.

## Entregables

- Panel de administración completo (materiales, recepción, usuarios).
- Pruebas y build verificados.
- App desplegada, documentada y con demo lista.
- Release `v1.0.0`.

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Cambios de último momento en la API | Alto | Congelar contrato al inicio del sprint |
| Falta de tiempo para pruebas | Medio | Priorizar login, guard de rutas y préstamo |
| Problemas de rewrites en el hosting | Medio | Probar rutas profundas tras desplegar |

## Demo del sprint

Flujo completo: admin da de alta material → usuario solicita préstamo → admin recibe el material con notas → usuario ve el préstamo actualizado. Todo desde la URL desplegada.
