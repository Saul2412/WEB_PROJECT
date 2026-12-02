import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MaterialService, PrestamoService, UsuarioService } from "../services";
import { formatDate } from "../utils/helpers";
import NotesModal from "../components/NotesModal";
import "../components/styles/index.css";

const Icon = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export default function AdminPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Pestaña activa: "items", "recepcion" o "usuarios"
  const [tab, setTab] = useState("items");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  // Listas de la API
  const [items, setItems] = useState([]);
  const [prestamos, setPrestamos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  // Control de carga por pestaña: solo se pide lo que se va a mostrar
  const [cargados, setCargados] = useState({
    items: false,
    prestamos: false,
    usuarios: false,
  });
  const [cargando, setCargando] = useState({
    items: true,
    prestamos: false,
    usuarios: false,
  });

  // Estados simples del formulario de material
  const [editId, setEditId] = useState(null);
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [deporte, setDeporte] = useState("Fútbol");
  const [estadoFisico, setEstadoFisico] = useState("NUEVO");
  const [cantidadTotal, setCantidadTotal] = useState(1);
  const [guardando, setGuardando] = useState(false);

  // Buscador de usuarios
  const [busqueda, setBusqueda] = useState("");

  // Modal de notas de recepción
  const [notasModal, setNotasModal] = useState(null);

  // Usuario pendiente de confirmar baja
  const [bajaPendiente, setBajaPendiente] = useState(null);

  // Candados para evitar envíos dobles con doble clic
  const guardandoRef = useRef(false);
  const recibiendoRef = useRef(false);
  const rolRef = useRef(false);
  const estadoRef = useRef(false);

  // Abre el modal y devuelve el texto de las notas, o null si se cancela
  const pedirNotas = (loan, estadoDevolucion) =>
    new Promise((resolve) =>
      setNotasModal({ loan, estadoDevolucion, resolve }),
    );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Carga cada catálogo por separado para no repetir peticiones innecesarias
  const cargarItems = async () => {
    setCargando((c) => ({ ...c, items: true }));
    setError("");
    try {
      const res = await MaterialService.listar();
      const data = await res.json().catch(() => []);
      setItems(Array.isArray(data) ? data : []);
      setCargados((c) => ({ ...c, items: true }));
    } catch (err) {
      setError("Error al cargar materiales: " + err.message);
    } finally {
      setCargando((c) => ({ ...c, items: false }));
    }
  };

  const cargarPrestamos = async () => {
    setCargando((c) => ({ ...c, prestamos: true }));
    setError("");
    try {
      const res = await PrestamoService.listar();
      const data = await res.json().catch(() => []);
      setPrestamos(Array.isArray(data) ? data : []);
      setCargados((c) => ({ ...c, prestamos: true }));
    } catch (err) {
      setError("Error al cargar préstamos: " + err.message);
    } finally {
      setCargando((c) => ({ ...c, prestamos: false }));
    }
  };

  const cargarUsuarios = async () => {
    setCargando((c) => ({ ...c, usuarios: true }));
    setError("");
    try {
      const res = await UsuarioService.listar();
      const data = await res.json().catch(() => []);
      setUsuarios(Array.isArray(data) ? data : []);
      setCargados((c) => ({ ...c, usuarios: true }));
    } catch (err) {
      setError("Error al cargar usuarios: " + err.message);
    } finally {
      setCargando((c) => ({ ...c, usuarios: false }));
    }
  };

  // Carga inicial: solo la pestaña visible (Alta y Edición)
  const cargaInicialRef = useRef(false);
  useEffect(() => {
    if (cargaInicialRef.current) return;
    cargaInicialRef.current = true;
    cargarItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al cambiar de pestaña, carga su lista solo la primera vez
  const cambiarTab = (nueva) => {
    setTab(nueva);
    if (nueva === "items" && !cargados.items && !cargando.items) {
      cargarItems();
    }
    if (nueva === "recepcion" && !cargados.prestamos && !cargando.prestamos) {
      cargarPrestamos();
    }
    if (nueva === "usuarios" && !cargados.usuarios && !cargando.usuarios) {
      cargarUsuarios();
    }
  };

  // Limpia el formulario
  const limpiarFormulario = () => {
    setEditId(null);
    setCodigo("");
    setNombre("");
    setDeporte("Fútbol");
    setEstadoFisico("NUEVO");
    setCantidadTotal(1);
  };

  // Llena el formulario para editar un artículo
  const empezarEditar = (item) => {
    setMensaje("");
    setError("");
    setEditId(item.id);
    setCodigo(item.codigo);
    setNombre(item.nombre);
    setDeporte(item.deporte);
    setEstadoFisico(item.estadoFisico || "BUENO");
    setCantidadTotal(item.cantidadTotal ?? item.disponibles ?? 1);
  };

  // Guardar nuevo material o actualizar existente
  const guardarMaterial = async (e) => {
    e.preventDefault();
    if (guardandoRef.current) return;

    setMensaje("");
    setError("");

    // Validación previa: evita enviar datos incompletos o inválidos
    if (!editId) {
      if (!codigo.trim() || !nombre.trim()) {
        setError("Completa el código y el nombre del material");
        return;
      }
    }

    const cantidad = Number(cantidadTotal);
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      setError("La cantidad total debe ser un número mayor o igual a 1");
      return;
    }

    guardandoRef.current = true;
    setGuardando(true);

    try {
      let res;
      if (editId) {
        // Actualizar material existente
        res = await MaterialService.actualizar(editId, {
          estadoFisico,
          cantidadTotal: cantidad,
        });
      } else {
        // Registrar material nuevo
        res = await MaterialService.crear({
          codigo: codigo.trim(),
          nombre: nombre.trim(),
          deporte,
          estadoFisico,
          cantidadTotal: cantidad,
        });
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 409) {
          const campo = data?.campo === "codigo" ? "código" : "material";
          setError(
            `Ya existe un ${campo} con ese valor. Usa uno diferente.`,
          );
          return;
        }
        setError(data.message || "No se pudo guardar el material");
        return;
      }

      setMensaje(editId ? "Material actualizado" : "Material registrado");
      limpiarFormulario();

      // Actualiza solo la lista de materiales con la respuesta del servidor
      const guardado = data?.item ?? data;
      if (guardado?.id) {
        setItems((prev) => {
          const existe = prev.some((i) => i.id === guardado.id);
          return existe
            ? prev.map((i) => (i.id === guardado.id ? guardado : i))
            : [guardado, ...prev];
        });
      } else {
        await cargarItems();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      guardandoRef.current = false;
      setGuardando(false);
    }
  };

  // Recibir material prestado
  const recibirMaterial = async (loanId, estadoDevolucion) => {
    if (recibiendoRef.current) return;
    recibiendoRef.current = true;

    setMensaje("");
    setError("");

    try {
      // Modal propio en lugar de window.prompt
      const loan = prestamos.find((p) => (p.loanId ?? p.id) === loanId);
      const notas = await pedirNotas(loan, estadoDevolucion);

      // Si cancela (null), no se registra la devolución
      if (notas === null) return;

      const res = await PrestamoService.devolver(loanId, {
        estadoDevolucion,
        notas,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "Error al recibir el material");
        return;
      }

      setMensaje(`Préstamo #${loanId} recibido como ${estadoDevolucion}`);
      // Quita el préstamo de la lista activa
      setPrestamos((prev) =>
        prev.filter((p) => (p.loanId ?? p.id) !== loanId),
      );

      // Actualiza el stock en memoria según el estado de devolución:
      // BUENO vuelve a disponibles; DAÑADO se descuenta del total.
      const itemId = data?.itemId;
      const cantidadDevuelta = Number(data?.cantidad) || 0;
      const itemExiste = items.some((i) => i.id === itemId);

      if (itemId != null && itemExiste) {
        setItems((prev) =>
          prev.map((item) => {
            if (item.id !== itemId) return item;
            const total = item.cantidadTotal ?? item.disponibles ?? 0;

            if (estadoDevolucion === "BUENO") {
              return {
                ...item,
                disponibles: Math.min(
                  total,
                  (item.disponibles ?? 0) + cantidadDevuelta,
                ),
              };
            }

            return {
              ...item,
              cantidadTotal: Math.max(0, total - cantidadDevuelta),
            };
          }),
        );
      } else {
        await cargarItems();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      recibiendoRef.current = false;
    }
  };

  // Cambiar rol entre USER y ADMIN
  const cambiarRolUsuario = async (usuario) => {
    if (rolRef.current) return;

    // Un administrador no puede quitarse a sí mismo el rol
    if (usuario.id === user?.id) {
      setError("No puedes cambiar el rol de tu propia cuenta");
      return;
    }

    setMensaje("");
    setError("");
    const nuevoRol = usuario.rol === "ADMIN" ? "USER" : "ADMIN";

    rolRef.current = true;
    try {
      const res = await UsuarioService.cambiarRol(usuario.id, nuevoRol);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "No se pudo cambiar el rol");
        return;
      }

      setMensaje(`Rol de ${usuario.nombre} cambiado a ${nuevoRol}`);
      // Refleja el cambio sin volver a pedir toda la lista
      setUsuarios((prev) =>
        prev.map((u) => (u.id === usuario.id ? { ...u, rol: nuevoRol } : u)),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      rolRef.current = false;
    }
  };

  // Dar de baja o reactivar una cuenta
  const cambiarEstadoUsuario = async (usuario, activo) => {
    if (estadoRef.current) return;

    if (usuario.id === user?.id) {
      setError("No puedes dar de baja tu propia cuenta");
      return;
    }

    setMensaje("");
    setError("");
    estadoRef.current = true;
    try {
      const res = await UsuarioService.cambiarEstado(usuario.id, activo);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "No se pudo actualizar la cuenta");
        return;
      }

      setMensaje(
        activo
          ? `Cuenta de ${usuario.nombre} reactivada`
          : `Cuenta de ${usuario.nombre} dada de baja`,
      );
      setBajaPendiente(null);
      // Refleja el cambio sin volver a pedir toda la lista
      setUsuarios((prev) =>
        prev.map((u) => (u.id === usuario.id ? { ...u, activo } : u)),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      estadoRef.current = false;
    }
  };

  // Filtros simples
  const prestamosActivos = prestamos.filter((p) => p.estatus === "ACTIVO");
  // Los más recientes primero para que el alta se vea de inmediato
  const itemsOrdenados = [...items].sort((a, b) => b.id - a.id);
  const usuariosFiltrados = usuarios.filter(
    (u) =>
      u.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.matricula?.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div className="dashboard-layout">
      <aside
        className="sidebar"
        style={{
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          height: "100vh",
          padding: "20px 16px",
          boxSizing: "border-box",
        }}
      >
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Icon size={22}>
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2v20M2 12h20" />
              <path d="M5 5c3 3 3 11 0 14M19 5c-3 3-3 11 0 14" />
            </Icon>
          </div>
          <div>
            <p className="sidebar-title">CampusPlay</p>
            <p className="sidebar-sub">Universidad</p>
          </div>
        </div>

        <p className="sidebar-section-label">PLATAFORMA</p>
        <nav className="sidebar-nav">
          <Link to="/AdminPanel" className="nav-item active">
            <span className="nav-icon-wrap">
              <Icon size={18}>
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </Icon>
            </span>
            Panel admin
          </Link>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="nav-item"
          style={{
            marginTop: "auto",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#ef4444",
          }}
        >
          <span className="nav-icon-wrap">
            <Icon size={18}>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </Icon>
          </span>
          Cerrar sesión
        </button>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div>
            <p className="topbar-eyebrow">Coordinación Deportiva</p>
            <h1 className="topbar-greeting">Hola {user?.nombre || "Admin"}</h1>
          </div>
        </header>

        <main className="content-body">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">ADMINISTRACIÓN</p>
              <h2 className="section-title">Panel de control</h2>
            </div>
          </div>

          {/* Botones de pestañas */}
          <div className="category-pills">
            <button
              type="button"
              className={`pill-btn ${tab === "items" ? "active" : ""}`}
              onClick={() => cambiarTab("items")}
            >
              1. Alta y Edición{cargados.items ? ` (${items.length})` : ""}
            </button>
            <button
              type="button"
              className={`pill-btn ${tab === "recepcion" ? "active" : ""}`}
              onClick={() => cambiarTab("recepcion")}
            >
              2. Recepción
              {cargados.prestamos ? ` (${prestamosActivos.length})` : ""}
            </button>
            <button
              type="button"
              className={`pill-btn ${tab === "usuarios" ? "active" : ""}`}
              onClick={() => cambiarTab("usuarios")}
            >
              3. Usuarios{cargados.usuarios ? ` (${usuarios.length})` : ""}
            </button>
          </div>

          {/* Mensajes de éxito o error */}
          {mensaje && (
            <p style={{ color: "#15803d", fontWeight: "600" }}>{mensaje}</p>
          )}
          {error && (
            <p style={{ color: "#ef4444", fontWeight: "600" }}>{error}</p>
          )}

          <>
            {/* Carga solo de la pestaña visible */}
            {tab === "items" && cargando.items && <p>Cargando...</p>}
            {tab === "recepcion" && cargando.prestamos && <p>Cargando...</p>}
            {tab === "usuarios" && cargando.usuarios && <p>Cargando...</p>}

            {/* PESTAÑA 1: MATERIALES */}
            {tab === "items" && !cargando.items && (
                <div>
                  <form
                    onSubmit={guardarMaterial}
                    className="material-card"
                    style={{
                      marginBottom: "20px",
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Código (ej. DEP-14)"
                      value={codigo}
                      onChange={(e) => setCodigo(e.target.value)}
                      disabled={editId !== null}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Nombre del artículo"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      disabled={editId !== null}
                      required
                    />
                    <select
                      value={deporte}
                      onChange={(e) => setDeporte(e.target.value)}
                      disabled={editId !== null}
                    >
                      <option value="Fútbol">Fútbol</option>
                      <option value="Básquetbol">Básquetbol</option>
                      <option value="Voleibol">Voleibol</option>
                      <option value="Atletismo">Atletismo</option>
                      <option value="Béisbol">Béisbol</option>
                      <option value="Tenis de mesa">Tenis de mesa</option>
                    </select>
                    <select
                      value={estadoFisico}
                      onChange={(e) => setEstadoFisico(e.target.value)}
                    >
                      <option value="NUEVO">NUEVO</option>
                      <option value="BUENO">BUENO</option>
                      <option value="DESGASTADO">DESGASTADO</option>
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={cantidadTotal}
                      onChange={(e) => setCantidadTotal(e.target.value)}
                      required
                      style={{ width: "80px" }}
                    />
                    <button
                      type="submit"
                      className="btn-solicitar"
                      style={{ width: "auto", padding: "8px 16px" }}
                      disabled={guardando}
                    >
                      {guardando
                        ? "Guardando..."
                        : editId
                          ? "Actualizar"
                          : "Registrar"}
                    </button>
                    {editId && (
                      <button
                        type="button"
                        className="pill-btn"
                        onClick={limpiarFormulario}
                      >
                        Cancelar
                      </button>
                    )}
                  </form>

                  <div className="inventory-grid">
                    {itemsOrdenados.map((item) => (
                      <article key={item.id} className="material-card">
                        <div className="card-code-row">
                          <span className="material-code">#{item.codigo}</span>
                          <span
                            className={`status-badge ${(item.estadoFisico || "bueno").toLowerCase()}`}
                          >
                            {item.estadoFisico}
                          </span>
                        </div>
                        <h3 className="material-name">{item.nombre}</h3>
                        <p className="stock-text" style={{ textAlign: "left" }}>
                          {item.deporte} · Disponibles:{" "}
                          <strong>{item.disponibles}</strong>
                        </p>
                        <button
                          type="button"
                          className="btn-solicitar"
                          onClick={() => empezarEditar(item)}
                        >
                          Editar
                        </button>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* PESTAÑA 2: RECEPCIÓN DE MATERIAL */}
              {tab === "recepcion" && !cargando.prestamos && (
                <div className="inventory-grid">
                  {prestamosActivos.length === 0 && (
                    <p>No hay préstamos activos.</p>
                  )}
                  {prestamosActivos.map((p) => {
                    const id = p.loanId ?? p.id;
                    return (
                      <article key={id} className="material-card">
                        <div className="card-code-row">
                          <span className="material-code">#{id}</span>
                          <span className="status-badge bueno">
                            {p.estatus}
                          </span>
                        </div>
                        <h3 className="material-name">{p.item}</h3>
                        <div
                          className="stock-text"
                          style={{ textAlign: "left", lineHeight: "1.5" }}
                        >
                          <div>
                            <strong>Solicitante:</strong> {p.usuario}
                          </div>
                          <div>
                            <strong>Cantidad:</strong> {p.cantidad}
                          </div>
                          <div>
                            <strong>Actividad:</strong> {p.canchaOActividad}
                          </div>
                          {p.horaSalida && (
                            <div>
                              <strong>Salida:</strong>{" "}
                              {formatDate(p.horaSalida)}
                            </div>
                          )}
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            type="button"
                            className="btn-solicitar"
                            onClick={() => recibirMaterial(id, "BUENO")}
                          >
                            Recibir Bueno
                          </button>
                          <button
                            type="button"
                            className="btn-solicitar"
                            style={{
                              backgroundColor: "#fee2e2",
                              color: "#b91c1c",
                            }}
                            onClick={() => recibirMaterial(id, "DANADO")}
                          >
                            Dañado
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* PESTAÑA 3: USUARIOS */}
              {tab === "usuarios" && !cargando.usuarios && (
                <div>
                  <div
                    className="search-box"
                    style={{ marginBottom: "16px", maxWidth: "350px" }}
                  >
                    <input
                      type="text"
                      placeholder="Buscar por nombre o matrícula"
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                    />
                  </div>

                  <div className="inventory-grid">
                    {usuariosFiltrados.map((u) => {
                      const esPropia = u.id === user?.id;
                      const activo = u.activo !== false;
                      const confirmandoBaja = bajaPendiente === u.id;

                      return (
                        <article key={u.id} className="material-card">
                          <div className="card-code-row">
                            <span className="material-code">
                              {u.matricula || `#${u.id}`}
                            </span>
                            <span
                              className={`status-badge ${u.rol === "ADMIN" ? "nuevo" : "bueno"}`}
                            >
                              {u.rol}
                            </span>
                          </div>
                          <h3 className="material-name">{u.nombre}</h3>
                          <p
                            className="stock-text"
                            style={{ textAlign: "left" }}
                          >
                            {u.email}
                          </p>
                          <p
                            style={{
                              margin: "0 0 10px",
                              fontSize: "12px",
                              fontWeight: "700",
                              color: activo ? "#15803d" : "#b91c1c",
                            }}
                          >
                            {activo ? "ACTIVO" : "INACTIVO"}
                            {esPropia ? " · Tu cuenta" : ""}
                          </p>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px",
                            }}
                          >
                            <button
                              type="button"
                              className="btn-solicitar"
                              onClick={() => cambiarRolUsuario(u)}
                              disabled={esPropia}
                              title={
                                esPropia
                                  ? "No puedes cambiar el rol de tu propia cuenta"
                                  : undefined
                              }
                            >
                              Cambiar a {u.rol === "ADMIN" ? "USER" : "ADMIN"}
                            </button>

                            {confirmandoBaja ? (
                              <div
                                style={{
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: "8px",
                                  alignItems: "center",
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: "700",
                                    color: "#b91c1c",
                                  }}
                                >
                                  ¿Confirmar baja?
                                </span>
                                <button
                                  type="button"
                                  className="btn-solicitar"
                                  style={{
                                    width: "auto",
                                    padding: "6px 12px",
                                    backgroundColor: "#fee2e2",
                                    color: "#b91c1c",
                                  }}
                                  onClick={() => cambiarEstadoUsuario(u, false)}
                                >
                                  Sí, dar de baja
                                </button>
                                <button
                                  type="button"
                                  className="pill-btn"
                                  onClick={() => setBajaPendiente(null)}
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="btn-solicitar"
                                style={
                                  activo
                                    ? {
                                        backgroundColor: "#fee2e2",
                                        color: "#b91c1c",
                                      }
                                    : undefined
                                }
                                onClick={() =>
                                  activo
                                    ? setBajaPendiente(u.id)
                                    : cambiarEstadoUsuario(u, true)
                                }
                                disabled={esPropia}
                                title={
                                  esPropia
                                    ? "No puedes dar de baja tu propia cuenta"
                                    : undefined
                                }
                              >
                                {activo ? "Dar de baja" : "Reactivar"}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
          </>
        </main>
      </div>

      {/* Modal de notas de recepción */}
      {notasModal && (
        <NotesModal
          loan={notasModal.loan}
          estadoDevolucion={notasModal.estadoDevolucion}
          onCancel={() => {
            notasModal.resolve(null);
            setNotasModal(null);
          }}
          onConfirm={(notas) => {
            notasModal.resolve(notas);
            setNotasModal(null);
          }}
        />
      )}
    </div>
  );
}
