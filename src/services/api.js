import { getToken, logout } from './session';

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export async function request(path, { method = 'GET', body } = {}) {
  const token = getToken();
  let response;

  try {
    response = await fetch(`${API}${path}`, {
      method,
      headers: {
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. Verifica tu conexión.');
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && token) {
      logout();
      window.location.href = '/login';
      return null;
    }
    if (response.status === 403) {
      throw new Error('No tienes permisos para realizar esta acción.');
    }
    throw new Error(data?.message ?? data?.error ?? `Error ${response.status}`);
  }

  return data;
}