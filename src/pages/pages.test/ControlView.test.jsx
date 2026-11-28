import { vi } from 'vitest';
import { apiFetch } from '../../services/authService';
vi.mock('../../services/authService');

const EDIFICIOS = [
  { edificioId: 'ED001', nomEdificio: 'Torre Central', cantidad: 2 },
  { edificioId: 'ED002', nomEdificio: 'Edificio Los Condes', cantidad: 1 },
];
const PERSONAS = {
  ED001: [{ nomPersona: 'Juan Pérez', rut: '223162485', estado: 'DENTRO', hora: '08:30', visitante: false }],
  ED002: [],
};
const ok = (body) => ({ ok: true, status: 200, json: async () => body });

beforeEach(() => {
  apiFetch.mockImplementation(async (path, opts) => {
    if (opts?.method === 'POST') return ok({ mensaje: 'Laura Rojas: entrada registrada.', persona: {} });
    return path.endsWith('/personas') ? ok(PERSONAS) : ok(EDIFICIOS);
  });
});