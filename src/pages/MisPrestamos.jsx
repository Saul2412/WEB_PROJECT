import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PrestamoService } from "../services/index";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/helpers";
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

/* Componentes de layout declarados fuera del componente para no recrearlos en cada render */
const Sidebar = ({ active, onLogout }) => (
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
      <Link
        to="/Inventario"
        className={`nav-item ${active === "inventario" ? "active" : ""}`}
      >
        <span className="nav-icon-wrap">
          <Icon size={18}>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </Icon>
        </span>
        Inventario
      </Link>

      <Link
        to="/MisPrestamos"
        className={`nav-item ${active === "prestamos" ? "active" : ""}`}
      >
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
      onClick={onLogout}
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
);

const Topbar = ({ nombre }) => (
  <header className="topbar">
    <div>
      <p className="topbar-eyebrow">¿Qué necesitas hoy?</p>
      <h1 className="topbar-greeting">Hola {nombre || "Saul"}</h1>
    </div>
    <button type="button" className="bell-btn" aria-label="Notificaciones">
      <Icon size={19}>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </Icon>
    </button>
  </header>
);

const DashboardLayout = ({ active, user, onLogout, children }) => (
  <div className="dashboard-layout">
    <Sidebar active={active} onLogout={onLogout} />
    <div className="main-content">
      <Topbar nombre={user?.nombre} />
      <main className="content-body">{children}</main>
    </div>
  </div>
);

export default function MisPrestamos() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const cargaInicialRef = useRef(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    if (cargaInicialRef.current) return;
    cargaInicialRef.current = true;

    const cargarPrestamos = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await PrestamoService.listar();
        const data = await response.json();
        setPrestamos(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "No se pudieron cargar los préstamos");
      } finally {
        setLoading(false);
      }
    };

    cargarPrestamos();
  }, []);

  if (loading) {
    return (
      <DashboardLayout active="prestamos" user={user} onLogout={handleLogout}>
        <p>Cargando tus préstamos...</p>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout active="prestamos" user={user} onLogout={handleLogout}>
        <p style={{ color: "#ef4444" }}>Error al cargar préstamos: {error}</p>
      </DashboardLayout>
    );
  }

  if (!prestamos || prestamos.length === 0) {
    return (
      <DashboardLayout active="prestamos" user={user} onLogout={handleLogout}>
        <div className="section-header">
          <div>
            <p className="section-eyebrow">MIS PRÉSTAMOS</p>
            <h2 className="section-title">Tus préstamos</h2>
          </div>
        </div>
        <p>Aún no tienes préstamos registrados.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout active="prestamos" user={user} onLogout={handleLogout}>
      <div className="section-header">
        <div>
          <p className="section-eyebrow">MIS PRÉSTAMOS</p>
          <h2 className="section-title">Tus préstamos</h2>
        </div>
        <span className="items-count">{prestamos.length} artículo(s)</span>
      </div>

      <div className="inventory-grid">
        {prestamos.map((p) => {
          const folio = p.loanId ?? p.id;
          const esActivo = p.estatus === "ACTIVO";

          return (
            <article key={folio} className="material-card">
              <div className="card-top">
                <div
                  className={`material-icon-box ${esActivo ? "blue" : "purple"}`}
                >
                  <Icon size={32}>
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </Icon>
                </div>

                <div className="card-meta">
                  <div className="card-code-row">
                    <span className="material-code">#{folio}</span>
                    <span
                      className={`status-badge ${
                        esActivo ? "bueno" : "desgastado"
                      }`}
                    >
                      {p.estatus}
                    </span>
                  </div>

                  <h3 className="material-name" title={p.item}>
                    {p.item}
                  </h3>

                  <div
                    className="stock-text"
                    style={{ textAlign: "left", lineHeight: "1.5" }}
                  >
                    <div>
                      <strong>Cantidad:</strong> {p.cantidad}
                    </div>
                    <div>
                      <strong>Actividad:</strong> {p.canchaOActividad}
                    </div>
                    <div>
                      <strong>Salida:</strong> {formatDate(p.horaSalida)}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
