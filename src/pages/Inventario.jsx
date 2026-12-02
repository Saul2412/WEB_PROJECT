import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MaterialService, PrestamoService } from "../services";
import { CATEGORIAS_MATERIAL } from "../utils/constants";
import AssignModal from "../components/AssignModal";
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

const COLOR_POR_CATEGORIA = {
  Fútbol: "green",
  Básquetbol: "orange",
  Voleibol: "blue",
  Atletismo: "purple",
  Béisbol: "yellow",
  "Tenis de mesa": "green",
};

const adaptarMaterial = (api) => ({
  id: api.codigo,
  apiId: api.id,
  nombre: api.nombre,
  categoria: api.deporte,
  estado: api.estadoFisico || "BUENO",
  disponibles: api.disponibles ?? 0,
  total: api.cantidadTotal ?? api.total ?? api.disponibles ?? 0,
  color: COLOR_POR_CATEGORIA[api.deporte] || "yellow",
});

const mensajeError = (data, porDefecto) =>
  data?.errors?.length
    ? data.errors.map((er) => `${er.campo}: ${er.mensaje}`).join(", ")
    : data?.message || porDefecto;

export default function Index() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const enviandoRef = useRef(false);
  const cargaInicialRef = useRef(false);

  const [materiales, setMateriales] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [materialSeleccionado, setMaterialSeleccionado] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errorModal, setErrorModal] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const cargarMateriales = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await MaterialService.listar();
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(mensajeError(data, "No se pudo cargar el inventario"));
        return;
      }
      const lista = Array.isArray(data)
        ? data
        : data?.items || data?.data || [];
      setMateriales(lista.map(adaptarMaterial));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cargaInicialRef.current) return;
    cargaInicialRef.current = true;
    cargarMateriales();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSolicitar = (item) => {
    setErrorModal("");
    setMaterialSeleccionado(item);
  };

  const handleCerrarModal = () => {
    if (saving) return;
    setMaterialSeleccionado(null);
    setErrorModal("");
  };

  const handleConfirmarPrestamo = async ({ cantidad, canchaOActividad }) => {
    // Evita registrar el mismo préstamo dos veces por doble clic
    if (enviandoRef.current) return;
    enviandoRef.current = true;

    setSaving(true);
    setErrorModal("");
    try {
      const res = await PrestamoService.solicitar({
        itemId: materialSeleccionado.apiId,
        cantidad,
        canchaOActividad,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorModal(mensajeError(data, "No se pudo solicitar el material"));
        return;
      }
      setMaterialSeleccionado(null);

      // Actualiza el stock en memoria con la respuesta del préstamo
      const itemId = data?.itemId;
      const cantidadPrestada = Number(data?.cantidad) || 0;
      if (itemId != null) {
        setMateriales((prev) =>
          prev.map((m) =>
            m.apiId === itemId
              ? {
                  ...m,
                  disponibles: Math.max(0, m.disponibles - cantidadPrestada),
                }
              : m,
          ),
        );
      } else {
        await cargarMateriales();
      }
    } catch (err) {
      setErrorModal(err.message);
    } finally {
      enviandoRef.current = false;
      setSaving(false);
    }
  };

  const materialesFiltrados = materiales.filter((item) => {
    const coincideTexto =
      item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.id.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaActiva === "Todos" || item.categoria === categoriaActiva;
    const coincideStock = !soloDisponibles || item.disponibles > 0;

    return coincideTexto && coincideCategoria && coincideStock;
  });

  const renderMaterialIcon = (id, categoria) => {
    switch (id) {
      case "FUT-01":
        return (
          <Icon size={32}>
            <circle cx="12" cy="12" r="10" />
            <polygon points="12 7 16 10 14.5 15 9.5 15 8 10" />
            <path d="M12 2v5M21.5 9l-5.5 1M18 20l-3.5-5M6 20l3.5-5M2.5 9l5.5 1" />
          </Icon>
        );
      case "BAS-04":
        return (
          <Icon size={32}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M2 12h20" />
            <path d="M5 5c3 3 3 11 0 14M19 5c-3 3-3 11 0 14" />
          </Icon>
        );
      case "VOL-02":
        return (
          <Icon size={32}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20M2 12a14.5 14.5 0 0 1 20 0" />
            <path d="M5.5 5.5c4 2 9 2 13 0" />
          </Icon>
        );
      case "FUT-08":
        return (
          <Icon size={32}>
            <path d="M6 20h12" />
            <path d="M8 20 11 5h2l3 15" />
            <path d="M9.5 13h5" />
          </Icon>
        );
      default:
        if (categoria === "Fútbol") return renderMaterialIcon("FUT-01");
        if (categoria === "Básquetbol") return renderMaterialIcon("BAS-04");
        if (categoria === "Voleibol") return renderMaterialIcon("VOL-02");
        return (
          <Icon size={32}>
            <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
          </Icon>
        );
    }
  };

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
          <Link to="/Inventario" className="nav-item active">
            <span className="nav-icon-wrap">
              <Icon size={18}>
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </Icon>
            </span>
            Inventario
          </Link>

          <Link to="/MisPrestamos" className="nav-item">
            <span className="nav-icon-wrap">
              <Icon size={18}>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </Icon>
            </span>
            Mis préstamos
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
            <p className="topbar-eyebrow">¿Qué necesitas hoy?</p>
            <h1 className="topbar-greeting">Hola {user?.nombre || "Saul"}</h1>
          </div>
          <button
            type="button"
            className="bell-btn"
            aria-label="Notificaciones"
          >
            <Icon size={19}>
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </Icon>
          </button>
        </header>

        <main className="content-body">
          <div className="toolbar-row">
            <div className="search-group">
              <div className="search-box">
                <Icon size={18}>
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </Icon>
                <input
                  type="text"
                  placeholder="Buscar material o código"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="filter-btn"
                aria-label="Filtros avanzados"
              >
                <Icon size={18}>
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="7" x2="17" y1="12" y2="12" />
                  <line x1="10" x2="14" y1="18" y2="18" />
                </Icon>
              </button>
            </div>

            <div className="availability-card">
              <div>
                <p className="availability-title">Solo disponibles</p>
                <p className="availability-sub">Ocultar artículos sin stock</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={soloDisponibles}
                className={`switch-toggle ${soloDisponibles ? "on" : ""}`}
                onClick={() => setSoloDisponibles(!soloDisponibles)}
              >
                <span className="switch-thumb" />
              </button>
            </div>
          </div>

          <div className="section-header">
            <div>
              <p className="section-eyebrow">INVENTARIO</p>
              <h2 className="section-title">Material disponible</h2>
            </div>
            <span className="items-count">
              {materialesFiltrados.length} artículos
            </span>
          </div>

          <div className="category-pills">
            {CATEGORIAS_MATERIAL.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${categoriaActiva === cat ? "active" : ""}`}
                onClick={() => setCategoriaActiva(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading && <p>Cargando material...</p>}
          {!loading && error && (
            <div>
              <p>{error}</p>
              <button type="button" onClick={cargarMateriales}>
                Reintentar
              </button>
            </div>
          )}
          {!loading && !error && materialesFiltrados.length === 0 && (
            <p>No hay artículos para mostrar.</p>
          )}

          <div className="inventory-grid">
            {materialesFiltrados.map((item) => {
              const agotado = item.disponibles === 0;
              const porcentaje = item.total
                ? Math.round((item.disponibles / item.total) * 100)
                : 0;

              return (
                <article key={item.id} className="material-card">
                  <div className="card-top">
                    <div className={`material-icon-box ${item.color}`}>
                      {renderMaterialIcon(item.id, item.categoria)}
                    </div>

                    <div className="card-meta">
                      <div className="card-code-row">
                        <span className="material-code">#{item.id}</span>
                        <span
                          className={`status-badge ${item.estado.toLowerCase()}`}
                        >
                          {item.estado}
                        </span>
                      </div>

                      <h3 className="material-name" title={item.nombre}>
                        {item.nombre}
                      </h3>

                      <div className="stock-row">
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${porcentaje}%` }}
                          />
                        </div>
                        <div className="stock-text">
                          <strong>{item.disponibles}</strong>/{item.total}
                          <br />
                          disp.
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-solicitar"
                    disabled={agotado}
                    onClick={() => handleSolicitar(item)}
                  >
                    {agotado ? "Agotado" : "Solicitar"}
                  </button>
                </article>
              );
            })}
          </div>
        </main>
      </div>

      {materialSeleccionado && (
        <AssignModal
          material={materialSeleccionado}
          icono={renderMaterialIcon(
            materialSeleccionado.id,
            materialSeleccionado.categoria,
          )}
          saving={saving}
          error={errorModal}
          onClose={handleCerrarModal}
          onConfirm={handleConfirmarPrestamo}
        />
      )}
    </div>
  );
}
