import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/Logo2-removebg-preview.png';

const ENLACES = [
  { texto: 'Inicio', href: "/" },
  { texto: 'Control Entradas-Salidas', href: "/control" },
  { texto: 'Iniciar Sesión', href: "/login" },
  { texto: 'Crear Cuenta', href: "/registro" },
];

function Header({ enlaces = ENLACES }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="encabezado-principal">
      <div className="header-container-top">
        <div className="contenedor-logo">
          <Link to="/" className="enlace-logo" onClick={cerrarMenu}>
            <h1 className="titulo-empresa">Acceso Seguro</h1>
            <span className="subtitulo-empresa">Soluciones de control de acceso y asistencia</span>
          </Link>
        </div>

        <button
          type='button'
          className="menu-toggle"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span className={`hamburger ${menuAbierto ? 'abierto' : ''}`} aria-hidden="true"></span>
        </button>
      </div>

      <nav
        id="menu-principal"
        aria-label="Principal"
        className={`navegacion ${menuAbierto ? 'activo' : ''}`}
      >
        <ul>
          {enlaces.map((e) => (
            <li key={e.texto}>
              <NavLink to={e.href} className="enlace-nav" onClick={cerrarMenu}>
                {e.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <img src={logo} alt="Logo Acceso Seguro" className="img-logo" />
    </header>
  );
}

export default Header;