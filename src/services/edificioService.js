import { request } from './api';

export async function listarEdificios() {
  const lista = await request('/api/edificios');
  return lista.map((e) => ({ id: e.edificioId, nombre: e.nomEdificio }));
}