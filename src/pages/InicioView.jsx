import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../styles/inicio.css";
import video from '../assets/Demo.mp4';

export default function InicioView() {
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const formatearHora = (fecha) => {
    const horas = String(fecha.getHours()).padStart(2, "0");
    const minutos = String(fecha.getMinutes()).padStart(2, "0");
    const segundos = String(fecha.getSeconds()).padStart(2, "0");
    return `${horas}:${minutos}:${segundos}`;
  };

  return (
    <main className="container mt-4">
      <section className="text-center p-5 rounded-3 shadow-sm mb-5 inicio-hero">
        <h2 className="display-5 fw-bold">Portal de Control de Acceso</h2>
        <p className="fs-5 fw-semibold" style={{ color: "#2e7d32" }}>
          Sistema Operativo • Servidor en línea
        </p>
        <div className="display-4 fw-bold mt-3 inicio-clock">
          {formatearHora(hora)}
        </div>
      </section>

      <section className="my-5">
        <h3 className="h5 fw-bold text-center mb-3">Conoce el sistema</h3>
        <div className="ratio ratio-16x9 mx-auto" style={{ maxWidth: '720px' }}>
          <video controls preload="none">
            <source src={video} type="video/mp4" />
            Tu navegador no soporta video HTML5.
          </video>
        </div>
      </section>

      <section className="row row-cols-1 row-cols-md-3 g-4">
        <article className="col">
          <div className="card h-100 shadow-sm text-center p-4 inicio-card">
            <h3 className="h5 fw-bold">Control de Entrada-Salida</h3>
            <p className="text-muted">Marcaje en tiempo real para empleados y visitantes.</p>
            <Link to="/control" className="btn btn-primary mt-auto">Ir a Control</Link>
          </div>
        </article>

        <article className="col">
          <div className="card h-100 shadow-sm text-center p-4 inicio-card">
            <h3 className="h5 fw-bold">Creación de Cuentas</h3>
            <p className="text-muted">Registro de perfiles de usuario.</p>
            <Link to="/registro" className="btn btn-primary mt-auto">Registrar Cuenta</Link>
          </div>
        </article>

        <article className="col">
          <div className="card h-100 shadow-sm text-center p-4 inicio-card">
            <h3 className="h5 fw-bold">Autenticación</h3>
            <p className="text-muted">Ingreso seguro para usuarios.</p>
            <Link to="/login" className="btn btn-primary mt-auto">Iniciar Sesión</Link>
          </div>
        </article>
      </section>
    </main>
  );
}