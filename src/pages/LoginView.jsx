import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { login } from '../services/authService';
import { normalizarRut } from '../utils/validators';
import '../styles/login.css';

export default function LoginView() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });

    if (!formData.username.trim() || !formData.password.trim()) {
      setMensaje({ texto: 'Por favor, completa todos los campos.', tipo: 'error' });
      return;
    }

    setEnviando(true);
    try {
      const usuario = await login(formData.username.trim(), formData.password);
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

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm login-card">
        <FormInput
          label="RUT o Correo"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="ejemplo@duoc.cl"
        />
        <FormInput
          label="Contraseña"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Ingrese su contraseña"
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