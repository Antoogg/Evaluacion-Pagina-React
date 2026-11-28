import { request } from './api';
import { guardarSesion, getSession, getSesion, logout } from './session';

export async function login(username, password) {
  const data = await request('/api/v1/auth/login', {
    method: 'POST',
    body: { username, password },
  });
  guardarSesion(data);
  return data.usuario;
}

export const registrar = ({ rut, nombre, email, pass }) =>
  request('/api/v1/auth/registro', {
    method: 'POST',
    body: { rut, nombre, email, pass },
  });

export { getSession, getSesion, logout };