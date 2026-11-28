import { Navigate, Outlet } from 'react-router-dom';
import { getSession } from '../services/authService';

export default function ProtectedRoute({ roles }) {
  const usuario = getSession();

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}