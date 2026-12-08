import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { request } from '../api';
import { guardarSesion, getSesion, logout } from '../session';

beforeEach(() => {
  sessionStorage.clear();
  vi.stubGlobal('fetch', vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function mockResponse({ ok = true, status = 200, json = () => Promise.resolve({}) } = {}) {
  return { ok, status, json };
}

describe('api - request', () => {
  it('realiza una petición GET simple sin headers extra cuando no hay token ni body', async () => {
    fetch.mockResolvedValue(mockResponse({ json: () => Promise.resolve({ ok: true }) }));

    const data = await request('/api/edificios');

    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/edificios$/),
      { method: 'GET', headers: {}, body: undefined }
    );
    expect(data).toEqual({ ok: true });
  });

  it('envía Content-Type, body serializado y Authorization cuando hay token', async () => {
    guardarSesion({ token: 'mi-token', usuario: { nombre: 'Ana', rol: 'GUARDIA' } });
    fetch.mockResolvedValue(mockResponse({ json: () => Promise.resolve({ creado: true }) }));

    const data = await request('/api/movimientos', { method: 'POST', body: { rut: '123456789' } });

    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/movimientos$/),
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer mi-token',
        },
        body: JSON.stringify({ rut: '123456789' }),
      }
    );
    expect(data).toEqual({ creado: true });
  });

  it('devuelve null en respuestas 204 No Content', async () => {
    fetch.mockResolvedValue(mockResponse({ status: 204 }));
    await expect(request('/api/personas/ED001/123456789', { method: 'DELETE' })).resolves.toBeNull();
  });

  it('lanza error de conexión si fetch falla', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(request('/api/edificios')).rejects.toThrow(
      'No se pudo conectar con el servidor. Verifica tu conexión.'
    );
  });

  it('lanza error de permisos ante respuesta 403', async () => {
    fetch.mockResolvedValue(mockResponse({ ok: false, status: 403, json: () => Promise.resolve({}) }));
    await expect(request('/api/personas/ED001/123', { method: 'DELETE' })).rejects.toThrow(
      'No tienes permisos para realizar esta acción.'
    );
  });

  it('usa message, error o código HTTP cuando el servidor responde con error', async () => {
    fetch.mockResolvedValueOnce(
      mockResponse({ ok: false, status: 400, json: () => Promise.resolve({ message: 'Dato inválido' }) })
    );
    await expect(request('/api/test')).rejects.toThrow('Dato inválido');

    fetch.mockResolvedValueOnce(
      mockResponse({ ok: false, status: 409, json: () => Promise.resolve({ error: 'Ya existe' }) })
    );
    await expect(request('/api/test')).rejects.toThrow('Ya existe');

    fetch.mockResolvedValueOnce(
      mockResponse({ ok: false, status: 500, json: () => Promise.reject(new Error('no json')) })
    );
    await expect(request('/api/test')).rejects.toThrow('Error 500');
  });

  it('en 401 sin token propaga el error del servidor sin cerrar sesión', async () => {
    fetch.mockResolvedValue(
      mockResponse({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ message: 'Credenciales incorrectas' }),
      })
    );
    await expect(request('/api/auth/login', { method: 'POST', body: {} })).rejects.toThrow(
      'Credenciales incorrectas'
    );
  });

  it('en 401 con token cierra sesión, redirige a /login y devuelve null', async () => {
    const locationMock = { href: '/' };
    vi.stubGlobal('location', locationMock);
    guardarSesion({ token: 'expirado', usuario: { nombre: 'Ana', rol: 'GUARDIA' } });
    fetch.mockResolvedValue(mockResponse({ ok: false, status: 401, json: () => Promise.resolve({}) }));

    const result = await request('/api/edificios');

    expect(result).toBeNull();
    expect(getSesion()).toBeNull();
    expect(locationMock.href).toBe('/login');
    logout();
  });
});
