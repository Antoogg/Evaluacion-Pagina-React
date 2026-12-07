import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { login } from '../services/authService';
import { normalizarRut, validarCorreo, validarRut } from '../utils/validators';
import '../styles/login.css';

export default function LoginView() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: '' });
    if (mensaje.texto) setMensaje({ texto: '', tipo: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return;

    setMensaje({ texto: '', tipo: '' });
    const usernameLimpio = formData.username.trim();
    const nuevosErrores = {};

    if (!usernameLimpio) {
      nuevosErrores.username = 'Ingresa tu RUT o correo.';
    } else if (usernameLimpio.includes('@')) {
      if (!validarCorreo(usernameLimpio)) {
        nuevosErrores.username = 'Correo inválido (use @duoc.cl, @profesor.duoc.cl o @gmail.com)';
      }
    } else if (!validarRut(usernameLimpio)) {
      nuevosErrores.username = 'RUT inválido (8 o 9 caracteres sin puntos ni guion, ej: 123456789).';
    }

    if (!formData.password.trim()) {
      nuevosErrores.password = 'Ingresa tu contraseña.';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    const identificador = usernameLimpio.includes('@')
      ? usernameLimpio.toLowerCase()
      : normalizarRut(usernameLimpio);

    setEnviando(true);
    try {
      const usuario = await login(identificador, formData.password);
      setMensaje({ texto: `¡Bienvenido/a, ${usuario.nombre}! Redirigiendo...`, tipo: 'exito' });
      setTimeout(() => {
        navigate(['Administrador', 'Guardia'].includes(usuario.rol) ? '/control' : '/');
      }, 1500);
    } catch (err) {
      setMensaje({ texto: err.message, tipo: 'error' });
      setEnviando(false);
    }
  };

  return (
    <div className="container login-container">
      <h1 className="text-center mb-4 login-title">Iniciar Sesión</h1>

      {mensaje.texto && (
        <div
          className={`alert ${mensaje.tipo === 'exito' ? 'alert-success' : 'alert-danger'}`}
          role="alert"
        >
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm login-card" noValidate>
        <FormInput
          label="RUT o Correo"
          name="username"
          value={formData.username}
          onChange={handleChange}
          error={errores.username}
          placeholder="Ej: 123456789 o ejemplo@duoc.cl"
          hint="Ingresa tu RUT sin puntos ni guion o tu correo permitido."
          required
        />
        <FormInput
          label="Contraseña"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errores.password}
          placeholder="Ingrese su contraseña"
          required
        />

        <button type="submit" className="btn btn-primary w-100 mt-3" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Ingresar'}
        </button>

        <div className="mt-3 text-center login-footer-link">
          <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
        </div>
      </form>
    </div>
  );
}