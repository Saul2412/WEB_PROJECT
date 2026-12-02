# Sprint 2 — Inventario y préstamos (usuario)

**Duración:** Semanas 3–4
**Rama:** `feature/sprint_2`
**Objetivo:** que el usuario consulte el material disponible, solicite un préstamo y consulte los que tiene activos.

## Alcance

Experiencia del rol `USER`: catálogo, búsqueda/filtros, stock y solicitud de préstamo.

## Historias de usuario

### HU-05 — Catálogo de material
> Como usuario quiero ver el material disponible para decidir qué solicitar.

**Criterios de aceptación**
- Listado con código, nombre, deporte, estado físico y stock (disponibles/total).
- Barra de progreso de disponibilidad y botón deshabilitado si está agotado.
- Búsqueda por nombre o código.
- Filtro por categoría (Todos, Fútbol, Básquetbol, Voleibol).
- Interruptor "Solo disponibles".
- Estados de carga, error con reintento y lista vacía.

**Tareas**
- [x] `pages/Inventario.jsx` con `MaterialService.listar()`.
- [x] Adaptador de la respuesta de la API al modelo de la vista.
- [x] Búsqueda, filtro por categoría y toggle de disponibilidad.
- [x] Iconos por deporte y badges de estado.
- [ ] Añadir las categorías restantes (Atletismo, Béisbol, Tenis de mesa) al filtro.

### HU-06 — Solicitar préstamo
> Como usuario quiero solicitar una cantidad de material indicando dónde lo usaré.

**Criterios de aceptación**
- Modal con el material elegido y su stock.
- Selector de cantidad limitado a las unidades disponibles.
- Campo obligatorio "Cancha o actividad".
- Aviso de hora límite de devolución.
- No se registra dos veces por doble clic.
- El stock se actualiza sin recargar la página.

**Tareas**
- [x] `components/AssignModal.jsx`.
- [x] `PrestamoService.solicitar()`.
- [x] Bloqueo con `useRef` para evitar envíos duplicados.
- [x] Actualización optimista del stock con la respuesta de la API.
- [x] Mensajes de error dentro del modal.

### HU-07 — Mis préstamos
> Como usuario quiero ver los préstamos que tengo y su estado.

**Criterios de aceptación**
- Lista con folio, material, cantidad, actividad, fecha de salida y estatus.
- Distingue activos de devueltos.
- Estados de carga, error y sin préstamos.

**Tareas**
- [x] `pages/MisPrestamos.jsx` con `PrestamoService.listar()`.
- [x] Badge de estatus y formateo de fechas (`es-MX`).
- [ ] Mostrar notas de devolución cuando existan.

## Entregables

- Catálogo funcional con búsqueda y filtros.
- Solicitud de préstamo completa.
- Historial de préstamos del usuario.

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| La API cambia el formato de respuesta | Alto | El adaptador centraliza el mapeo en un solo lugar |
| Stock desincronizado entre usuarios | Medio | Refrescar al entrar y validar en el servidor |

## Demo del sprint

Recorrido del catálogo con filtros, solicitud de un préstamo y verificación del stock y del registro en "Mis préstamos".
