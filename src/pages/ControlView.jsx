import { useState, useEffect } from 'react';
import FormularioMovimiento from '../components/edificio/FormularioMovimiento';
import PanelEdificios from '../components/edificio/PanelEdificios';
import { listarEdificios } from '../services/edificioService';
import { obtenerDatos, eliminarPersona } from '../services/personaService';
import { getSesion } from '../services/session';
import { registrarMovimiento } from '../services/movimientoService';
import '../styles/control.css';



function ControlView() {
  const [edificios, setEdificios] = useState([]);
  const [datos, setDatos] = useState({});
  const [idAbierto, setIdAbierto] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  const puedeEliminar = getSesion()?.rol === 'Administrador';



  useEffect(() => {
    Promise.all([listarEdificios(), obtenerDatos()])
      .then(([eds, d]) => {
        setEdificios(eds);
        setDatos(d);
        setIdAbierto(eds[0]?.id ?? null);
      })
      .catch((e) =>
        setMensaje({
          texto: e.message,
          tipo: 'danger',
        })
      )
      .finally(() => setCargando(false));
  }, []);

  const handleEliminar = async (idEdificio, rut) => {
    if (!window.confirm(`¿Eliminar a la persona con RUT ${rut}?`)) return;
    try {
      await eliminarPersona(idEdificio, rut);
      setDatos(await obtenerDatos());
      setMensaje({ texto: 'Persona eliminada.', tipo: 'success' });
    } catch (error) {
      setMensaje({ texto: error.message, tipo: 'danger' });
    }
  };

  const handleRegistrar = async ({ nombre, rut, idEdificio, tipo }) => {
    try {
      const res = await registrarMovimiento({ nombre, rut, idEdificio, tipo });
      setDatos(await obtenerDatos());
      setIdAbierto(idEdificio);
      setMensaje({
        texto: res?.mensaje ?? `${nombre}: ${tipo.startsWith('Entrada') ? 'entrada' : 'salida'} registrada.`,
        tipo: 'success',
      });
    } catch (error) {
      setMensaje({ texto: error.message, tipo: 'danger' });
    }
  };

  const personas = Object.values(datos).flat();
  const totalDentro = personas.filter((p) => p.estado === 'Dentro').length;

  return (
    <main className="container mt-4 mb-5">
      <div className="control-header-banner shadow-sm d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h2 className="h3 fw-bold mb-1">Panel de Control de Entradas y Salidas</h2>
          <p className="mb-0 text-white-50">Estado actual de accesos por edificio.</p>
        </div>
        <div className="d-flex gap-3">
          <div className="bg-white text-dark rounded px-3 py-2 text-center shadow-sm">
            <span className="d-block small text-muted fw-bold">DENTRO</span>
            <span className="fs-5 fw-bold text-success">{totalDentro}</span>
          </div>
          <div className="bg-white text-dark rounded px-3 py-2 text-center shadow-sm">
            <span className="d-block small text-muted fw-bold">PERSONAS</span>
            <span className="fs-5 fw-bold text-primary">{personas.length}</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <FormularioMovimiento edificios={edificios} onRegistrar={handleRegistrar} />
        </div>

        <div className="col-lg-8">
          {mensaje && (
            <div className={`alert alert-${mensaje.tipo}`} role="alert">
              {mensaje.texto}
            </div>
          )}
          <div className="card card-control p-4 shadow-sm">
            <h3 className="h5 fw-bold mb-3 text-dark border-bottom pb-2">Ocupación por edificios</h3>
            {cargando ? (
              <p className="text-muted mb-0">Cargando…</p>
            ) : (
              <PanelEdificios
                edificios={edificios}
                datos={datos}
                idAbierto={idAbierto}
                onToggle={(id) => setIdAbierto((actual) => (actual === id ? null : id))}
                onEliminar={puedeEliminar ? handleEliminar : undefined}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ControlView;