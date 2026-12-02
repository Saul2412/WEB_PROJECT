export default function MaterialCard({ material, onSolicitar }) {
  return (
    <article className="material-card">
      <h3>{material.nombre}</h3>
      <p>{material.categoria}</p>
      <button onClick={() => onSolicitar(material.id)} disabled={!material.disponibles}>
        {material.disponibles > 0 ? "Solicitar" : "Agotado"}
      </button>
    </article>
  );
}
