import { useState, useEffect } from "react";

const iniciales = (nombre = "") =>
  nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase() || "?";

const texto = (valor) =>
  valor && typeof valor === "object" ? valor.nombre || "" : valor || "";

const estilos = `
.notes-overlay{position:fixed;inset:0;background:rgba(15,23,42,.5);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;z-index:1000}
.notes-modal{width:100%;max-width:420px;background:#fff;border-radius:24px;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,.28);color:#0f172a}
.notes-eyebrow{margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:.08em;color:#0ea5e9}
.notes-title{margin:0 0 18px;font-size:22px}
.notes-summary{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid #e2e8f0;border-radius:16px;background:#f8fafc;margin-bottom:18px}
.notes-avatar{flex:0 0 44px;height:44px;border-radius:50%;background:#0ea5e9;color:#fff;font-weight:700;display:grid;place-items:center}
.notes-info{flex:1;min-width:0}
.notes-user,.notes-meta{margin:0;font-size:12px;color:#64748b}
.notes-item{margin:2px 0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.notes-chip{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700}
.notes-chip.bueno{background:#dcfce7;color:#15803d}
.notes-chip.danado{background:#fee2e2;color:#b91c1c}
.notes-label{display:block;margin-bottom:8px;font-size:13px;font-weight:700}
.notes-optional{font-weight:400;color:#94a3b8}
.notes-textarea{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #e2e8f0;border-radius:14px;font:inherit;resize:vertical;margin-bottom:18px}
.notes-textarea:focus{outline:0;border-color:#0ea5e9}
.notes-actions{display:flex;gap:12px}
.notes-btn-secondary,.notes-btn-primary{flex:1;min-height:48px;border-radius:14px;font:inherit;font-weight:700;cursor:pointer}
.notes-btn-secondary{border:1px solid #e2e8f0;background:#fff;color:#475569}
.notes-btn-primary{border:0;background:#0ea5e9;color:#fff}
.notes-btn-primary.danger{background:#ef4444}
.notes-btn-secondary:focus-visible,.notes-btn-primary:focus-visible{outline:2px solid #0ea5e9;outline-offset:2px}
@media (max-width:480px){.notes-overlay{align-items:flex-end;padding:0}.notes-modal{max-width:none;border-radius:24px 24px 0 0}}
`;

export default function NotesModal({
  loan,
  estadoDevolucion,
  onCancel,
  onConfirm,
}) {
  const [notas, setNotas] = useState("");
  const esDanado = estadoDevolucion === "DANADO";
  const datos = loan || {};
  const usuario = texto(datos.usuario);
  const item = texto(datos.item);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(notas.trim());
  };

  return (
    <div className="notes-overlay" onClick={onCancel}>
      <style>{estilos}</style>
      <form
        className="notes-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notes-title"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="notes-eyebrow">DEVOLUCIÓN</p>
        <h2 id="notes-title" className="notes-title">
          Recibir material
        </h2>

        <div className="notes-summary">
          <div className="notes-avatar">{iniciales(usuario)}</div>
          <div className="notes-info">
            <p className="notes-user">{usuario || "Solicitante"}</p>
            <p className="notes-item">{item || "Material"}</p>
            {datos.cantidad !== undefined && (
              <p className="notes-meta">
                Cantidad: {datos.cantidad}
                {datos.canchaOActividad ? ` · ${datos.canchaOActividad}` : ""}
              </p>
            )}
          </div>
          <span className={`notes-chip ${esDanado ? "danado" : "bueno"}`}>
            {esDanado ? "Dañado" : "Bueno"}
          </span>
        </div>

        <label className="notes-label" htmlFor="notes-textarea">
          Notas de recepción <span className="notes-optional">(opcional)</span>
        </label>
        <textarea
          id="notes-textarea"
          className="notes-textarea"
          rows={3}
          autoFocus
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          placeholder={
            esDanado
              ? "Describe el daño del material"
              : "Ej. Entregado completo y limpio"
          }
        />

        <div className="notes-actions">
          <button
            type="button"
            className="notes-btn-secondary"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className={`notes-btn-primary ${esDanado ? "danger" : ""}`}
          >
            Confirmar devolución
          </button>
        </div>
      </form>
    </div>
  );
}
