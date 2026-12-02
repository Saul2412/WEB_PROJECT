import { useRef, useState } from "react";
import "./styles/assignModal.css";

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

export default function AssignModal({
  material,
  icono,
  saving,
  error,
  onClose,
  onConfirm,
}) {
  const [cantidad, setCantidad] = useState(1);
  const [canchaOActividad, setCanchaOActividad] = useState("");
  const enviandoRef = useRef(false);

  const handleMenos = () => setCantidad((c) => Math.max(1, c - 1));
  const handleMas = () =>
    setCantidad((c) => Math.min(material.disponibles, c + 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || enviandoRef.current) return;
    if (!canchaOActividad.trim()) return;

    // Bloqueo inmediato: evita registrar el préstamo dos veces si se
    // hace doble clic antes de que React desactive el botón.
    enviandoRef.current = true;
    try {
      await onConfirm({ cantidad, canchaOActividad: canchaOActividad.trim() });
    } finally {
      enviandoRef.current = false;
    }
  };

  return (
    <div className="assign-overlay" onClick={onClose}>
      <form
        className="assign-modal"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="assign-header">
          <div>
            <p className="assign-eyebrow">NUEVO PRÉSTAMO</p>
            <h2 className="assign-title">Solicitar material</h2>
          </div>
          <button
            type="button"
            className="assign-close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <Icon size={18}>
              <path d="M18 6 6 18M6 6l12 12" />
            </Icon>
          </button>
        </div>

        {/* Material elegido */}
        <div className="assign-item">
          <div className={`material-icon-box ${material.color}`}>{icono}</div>
          <div className="assign-item-info">
            <span className="material-code">#{material.id}</span>
            <p className="assign-item-name">{material.nombre}</p>
            <p className="assign-item-stock">
              {material.disponibles} unidades disponibles
            </p>
          </div>
          <span className={`status-badge ${material.estado.toLowerCase()}`}>
            {material.estado}
          </span>
        </div>

        {/* Cantidad */}
        <label className="assign-label">Cantidad</label>
        <div className="assign-stepper">
          <button
            type="button"
            onClick={handleMenos}
            disabled={cantidad <= 1 || saving}
            aria-label="Menos"
          >
            −
          </button>
          <span className="assign-qty">{cantidad}</span>
          <button
            type="button"
            onClick={handleMas}
            disabled={cantidad >= material.disponibles || saving}
            aria-label="Más"
          >
            +
          </button>
        </div>
        <p className="assign-hint">Máximo {material.disponibles} unidades</p>

        {/* Cancha o actividad */}
        <label className="assign-label" htmlFor="canchaOActividad">
          Cancha o actividad
        </label>
        <div className="assign-input">
          <Icon size={16}>
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </Icon>
          <input
            id="canchaOActividad"
            type="text"
            name="canchaOActividad"
            value={canchaOActividad}
            onChange={(e) => setCanchaOActividad(e.target.value)}
            placeholder="Ej. Cancha norte, entrenamiento"
            required
          />
        </div>

        <div className="assign-notice">
          <Icon size={16}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </Icon>
          <span>
            El material debe devolverse hoy antes de las{" "}
            <strong>19:00 h</strong>.
          </span>
        </div>

        {error && <p className="assign-error">{error}</p>}

        <button
          type="submit"
          className="btn-primary assign-confirm"
          disabled={saving || !canchaOActividad.trim()}
        >
          {saving ? "Enviando..." : "Confirmar préstamo"}
        </button>
      </form>
    </div>
  );
}
