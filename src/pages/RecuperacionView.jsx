import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { validarCorreo } from '../utils/validators';
import '../styles/recuperacion.css';

export default function RecuperacionView() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    if (!validarCorreo(email)) {
      setError("Correo inválido (use @duoc.cl, @profesor.duoc.cl o @gmail.com)");
      return;
    }

    setMensaje("Se han enviado las instrucciones a tu correo.");
  };

  return (
    <div className="container recuperacion-container">
      <h1 className="text-center mb-4">Recuperar Contraseña</h1>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm recuperacion-card" noValidate>
        <FormInput
          label="Correo Electrónico"
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          error={error}
          placeholder="ejemplo@duoc.cl"
          hint="Usa tu correo @duoc.cl, @profesor.duoc.cl o @gmail.com."
          required
        />
        <button type="submit" className="btn btn-primary w-100 mt-3">
          Enviar Instrucciones
        </button>
        <div className="mt-3 text-center recuperacion-footer-link">
          <Link to="/login">Volver al inicio de sesión</Link>
        </div>
      </form>

    </div>
  );
}