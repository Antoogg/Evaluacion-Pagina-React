import { describe, it, expect, vi, beforeEach } from 'vitest';
import { request } from '../api';
import { guardarSesion } from '../session';
import { login, registrar } from '../authService';
import { listarEdificios } from '../edificioService';
import { registrarMovimiento } from '../movimientoService';
import { obtenerDatos, obtenerPersonasEdificio, eliminarPersona } from '../personaService';

vi.mock('../api', () => ({ request: vi.fn() }));
vi.mock('../session', () => ({
  guardarSesion: vi.fn(),
  getSession: vi.fn(),
  getSesion: vi.fn(),
  logout: vi.fn(),
}));

beforeEach(() => {
  vi.resetAllMocks();
});

describe('authService', () => {
  it('login envía credenciales, guarda sesión y devuelve el usuario', async () => {
    const respuesta = { token: 'jwt', usuario: { nombre: 'Ana', rol: 'ADMINISTRADOR' } };
    request.mockResolvedValue(respuesta);

    const usuario = await login('ana@duoc.cl', '1234');

    expect(request).toHaveBeenCalledWith('/api/auth/login', {
      method: 'POST',
      body: { username: 'ana@duoc.cl', password: '1234' },
    });
    expect(guardarSesion).toHaveBeenCalledWith(respuesta);
    expect(usuario).toEqual(respuesta.usuario);
  });

  it('registrar envía los datos del usuario al endpoint de registro', async () => {
    request.mockResolvedValue({ ok: true });
    const payload = { rut: '17252043K', nombre: 'Ana', email: 'ana@duoc.cl', pass: '1234' };

    await registrar(payload);

    expect(request).toHaveBeenCalledWith('/api/auth/registro', {
      method: 'POST',
      body: payload,
    });
  });
});

describe('edificioService', () => {
  it('listarEdificios adapta edificioId y nomEdificio a id y nombre', async () => {
    request.mockResolvedValue([
      { edificioId: 'ED001', nomEdificio: 'Torre Central' },
      { edificioId: 'ED002', nomEdificio: 'Edificio Norte' },
    ]);

    const edificios = await listarEdificios();

    expect(request).toHaveBeenCalledWith('/api/edificios');
    expect(edificios).toEqual([
      { id: 'ED001', nombre: 'Torre Central' },
      { id: 'ED002', nombre: 'Edificio Norte' },
    ]);
  });
});

describe('movimientoService', () => {
  it.each([
    ['Entrada', 'ADENTRO', false],
    ['EntradaVisitante', 'ADENTRO', true],
    ['Salida', 'AFUERA', false],
    ['SalidaVisitante', 'AFUERA', true],
  ])('traduce %s a tipo=%s y visitante=%s', async (tipoFront, tipoBack, visitante) => {
    request.mockResolvedValue({ mensaje: 'ok' });

    await registrarMovimiento({
      nombre: 'Ana Torres',
      rut: '17252043K',
      idEdificio: 'ED001',
      tipo: tipoFront,
    });

    expect(request).toHaveBeenCalledWith('/api/movimientos', {
      method: 'POST',
      body: {
        nomPersona: 'Ana Torres',
        rut: '17252043K',
        edificioId: 'ED001',
        tipo: tipoBack,
        visitante,
      },
    });
  });
});

describe('personaService', () => {
  it('obtenerDatos transforma el mapa de personas desde el formato del backend', async () => {
    request.mockResolvedValue({
      ED001: [
        { nomPersona: 'Juan Pérez', rut: '223162485', estado: 'DENTRO', hora: '08:30', visitante: false },
        { nomPersona: 'María Gómez', rut: '719676766', estado: 'AFUERA', hora: '12:15', visitante: true },
      ],
    });

    const datos = await obtenerDatos();

    expect(request).toHaveBeenCalledWith('/api/personas');
    expect(datos).toEqual({
      ED001: [
        { nombre: 'Juan Pérez', rut: '223162485', estado: 'Dentro', hora: '08:30', visitante: false },
        { nombre: 'María Gómez', rut: '719676766', estado: 'Fuera', hora: '12:15', visitante: true },
      ],
    });
  });

  it('obtenerPersonasEdificio solicita el edificio indicado y adapta los datos', async () => {
    request.mockResolvedValue([
      { nomPersona: 'Carlos', rut: '123456789', estado: 'DENTRO', hora: '09:00', visitante: false },
    ]);

    const lista = await obtenerPersonasEdificio('ED002');

    expect(request).toHaveBeenCalledWith('/api/personas/ED002');
    expect(lista).toEqual([
      { nombre: 'Carlos', rut: '123456789', estado: 'Dentro', hora: '09:00', visitante: false },
    ]);
  });

  it('eliminarPersona envía DELETE con edificio y RUT', async () => {
    request.mockResolvedValue(null);

    await eliminarPersona('ED001', '223162485');

    expect(request).toHaveBeenCalledWith('/api/personas/ED001/223162485', { method: 'DELETE' });
  });
});
