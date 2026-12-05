import { request } from './api';

const aFront = (p) => ({
  nombre: p.nomPersona,
  rut: p.rut,
  estado: p.estado === 'DENTRO' ? 'Dentro' : 'Fuera',
  hora: p.hora,
  visitante: p.visitante,
});

export async function obtenerDatos() {
  const datos = await request('/api/v1/persona');
  return Object.fromEntries(
    Object.entries(datos).map(([id, personas]) => [id, personas.map(aFront)])
  );
}

export async function obtenerPersonasEdificio(idEdificio) {
  const lista = await request(`/api/v1/persona/${idEdificio}`);
  return lista.map(aFront);
}

export const eliminarPersona = (idEdificio, rut) =>
  request(`/api/v1/persona/${idEdificio}/${rut}`, { method: 'DELETE' });