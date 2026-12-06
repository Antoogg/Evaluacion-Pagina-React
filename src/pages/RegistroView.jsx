import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { validarRut, validarCorreo, validarClave, normalizarRut } from '../utils/validators';
import { registrar } from '../services/authService';
import '../styles/registro.css';

export default function RegistroView() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ rut: '', nombre: '', email: '', pass: '' });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return;

    setMensaje({ texto: '', tipo: '' });
    const nuevosErrores = {};

    if (!validarRut(formData.rut)) nuevosErrores.rut = 'RUT inválido';
    if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!validarCorreo(formData.email)) {
      nuevosErrores.email = 'Correo inválido (use @duoc.cl, @profesor.duoc.cl o @gmail.com)';
    }
    if (!validarClave(formData.pass)) {
      nuevosErrores.pass = 'La clave debe tener entre 4 y 10 caracteres';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setEnviando(true);
    try {
      await registrar({
        ...formData,
        rut: normalizarRut(formData.rut.trim()),
        nombre: formData.nombre.trim(),
        email: formData.email.trim(),
      });
      setMensaje({
        texto: 'Registro exitoso. Redirigiendo al inicio de sesión...',
        tipo: 'exito',
      });
      setTimeout(() => navigate('/login'), 1500);
    } catch (error) {
      setMensaje({ texto: error.message, tipo: 'error' });
      setEnviando(false);
    }
  };

  return (
    <div className="container registro-container">
      <h1 className="text-center mb-4 registro-title">Crear Cuenta</h1>

      {mensaje.texto && (
        <div
          className={`alert ${mensaje.tipo === 'exito' ? 'alert-success' : 'alert-danger'}`}
          role="alert"
        >
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm registro-card">
        <FormInput
          label="RUT"
          name="rut"
          value={formData.rut}
          onChange={handleChange}
          error={errores.rut}
          placeholder="Ej: 123456789"
        />
        <FormInput
          label="Nombre Completo"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          error={errores.nombre}
          placeholder="Juan Pérez"
        />
        <FormInput
          label="Correo Electrónico"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errores.email}
          placeholder="ejemplo@duoc.cl"
        />
        <FormInput
          label="Contraseña"
          name="pass"
          type="password"
          value={formData.pass}
          onChange={handleChange}
          error={errores.pass}
          placeholder="Mínimo 4 caracteres"
        />

        <button type="submit" className="btn btn-primary w-100 mt-3" disabled={enviando}>
          {enviando ? 'Registrando...' : 'Registrarse'}
        </button>

        <div className="mt-3 text-center registro-footer-link">
          <Link to="/login">¿Ya tienes cuenta?</Link>
        </div>
      </form>
    </div>
  );
}