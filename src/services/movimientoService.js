import { request } from './api';

export const registrarMovimiento = ({ nombre, rut, idEdificio, tipo }) =>
  request('/api/v1/movimiento', {
    method: 'POST',
    body: {
      nomPersona: nombre,
      rut,
      edificioId: idEdificio,
      tipo: tipo.startsWith('Entrada') ? 'ADENTRO' : 'AFUERA',
      visitante: tipo.endsWith('Visitante'),
    },
  });