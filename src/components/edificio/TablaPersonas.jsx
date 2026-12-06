function FilaPersona({ persona, onEliminar }) {
  const dentro = persona.estado === 'Dentro';
  return (
    <tr>
      <td>{persona.nombre}</td>
      <td>{persona.rut}</td>
      <td>
        <span className={dentro ? 'badge-status-dentro' : 'badge-status-fuera'}>{persona.estado}</span>
      </td>
      <td>{persona.hora}</td>
      <td>
        <span className={`badge ${persona.visitante ? 'text-bg-secondary' : 'text-bg-primary'}`}>
          {persona.visitante ? 'Sí' : 'No'}
        </span>
      </td>
      {onEliminar && (
        <td>
          <button type="button" className="btn btn-sm btn-danger fw-medium" onClick={() => onEliminar(persona.rut)}>
            Eliminar
          </button>
        </td>
      )}
    </tr>
  );
}

function TablaPersonas({ personas = [], onEliminar }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0 tabla-control">
        <thead className="table-dark">
          <tr><th>Nombre</th><th>RUT</th><th>Estado</th><th>Hora</th><th>¿Es visitante?</th>
            {onEliminar && <th>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {personas.length === 0 ? (
            <tr><td colSpan={onEliminar ? 6 : 5} className="text-center text-muted">Sin registros de personas</td></tr>) : (
            personas.map((p) => <FilaPersona key={p.rut} persona={p} onEliminar={onEliminar} />)
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPersonas;