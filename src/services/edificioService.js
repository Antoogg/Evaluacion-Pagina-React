import { request } from './api';

const aFront = (p) => ({
  nombre: p.nomPersona,
  rut: p.rut,
  estado: p.estado === 'DENTRO' ? 'Dentro' : 'Fuera',
  hora: p.hora,
  visitante: p.visitante,
});

export async function listarEdificios() {
  const lista = await request('/api/v1/edificio');
  return lista.map((e) => ({ id: e.edificioId, nombre: e.nomEdificio }));
}

export async function obtenerDatos() {
  const datos = await request('/api/v1/edificio/personas');
  return Object.fromEntries(
    Object.entries(datos).map(([id, personas]) => [id, personas.map(aFront)])
  );
}

export function registrarMovimiento({ nombre, rut, idEdificio, tipo }) {
  return request('/api/v1/edificio', {
    method: 'POST',
    body: {
      nomPersona: nombre,
      rut,
      edificioId: idEdificio,
      tipo: tipo.startsWith('Entrada') ? 'ADENTRO' : 'AFUERA',
      visitante: tipo.endsWith('Visitante'),
    },
  });
}

export const eliminarPersona = (idEdificio, rut) =>
  request(`/api/v1/edificio/personas/${idEdificio}/${rut}`, { method: 'DELETE' });