# Guion de demo y entrega

## Antes de la presentación

```bash
npm install
npm run dev        # http://localhost:5173
```

Verificar que `.env` tenga `VITE_API_URL` y `VITE_API_APP_TOKEN` (la API debe estar arriba).

## Recorrido sugerido (8–10 minutos)

### 1. Registro y acceso (Sprint 1)
1. Abrir `/Register` y crear una cuenta de prueba.
2. Mostrar validaciones: contraseña menor a 8 caracteres y contraseñas distintas.
3. Iniciar sesión y señalar la redirección automática según rol.

### 2. Rutas protegidas (Sprint 1)
4. Con sesión `USER`, intentar entrar a `/AdminPanel` → redirige al inventario.
5. Cerrar sesión e intentar `/Inventario` sin sesión → redirige a `/Login`.

### 3. Catálogo y préstamo (Sprint 2)
6. En `/Inventario`, usar el buscador y los filtros por deporte.
7. Activar "Solo disponibles" y mostrar que el stock se refleja.
8. Solicitar material: cambiar cantidad, escribir cancha/actividad y confirmar.
9. Mostrar que el stock baja sin recargar y que el botón no permite doble envío.
10. Ir a `/MisPrestamos` y ver el préstamo con su estatus y fecha.

### 4. Administración (Sprint 3)
11. Entrar con una cuenta `ADMIN`.
12. Pestaña **Alta y Edición**: registrar material y luego editarlo.
13. Pestaña **Recepción**: recibir el préstamo como "Bueno" y luego otro como "Dañado" mostrando el modal de notas.
14. Pestaña **Usuarios**: buscar, cambiar rol y dar de baja con confirmación (señalar que no permite operar sobre la propia cuenta).

### 5. Cierre técnico
15. Mostrar `docs/SPRINTS.md` y las ramas `feature/sprint_1..3`.
16. Mostrar `npm run build` y el despliegue (si está publicado).

## Checklist de entrega

- [ ] La API responde y el login funciona
- [ ] `.env` configurado
- [ ] `npm run lint` sin errores (solo warnings conocidos)
- [ ] `npm run build` compila
- [ ] `README.md` y `docs/` actualizados
- [ ] `develop` fusionado en `main` con tag `v1.0.0`
- [ ] URL de despliegue probada en rutas profundas (`/Inventario`, `/AdminPanel`)

## Preguntas frecuentes del jurado

**¿Por qué dos tokens?**
`x-api-token` identifica a la aplicación (token compartido del equipo) y
`Authorization: Bearer` identifica al usuario. El cliente los adjunta en un solo lugar.

**¿Cómo se evita el doble envío?**
Con `useRef` como candado inmediato, antes de que React alcance a deshabilitar el botón.

**¿Cómo se protegen las rutas?**
`ProtectedRoute` lee el rol del `AuthContext` y redirige a la pantalla propia del rol,
evitando bucles de redirección.
