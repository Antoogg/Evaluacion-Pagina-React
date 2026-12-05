import { request } from './api';

export async function listarEdificios() {
  const lista = await request('/api/v1/edificio');
  return lista.map((e) => ({ id: e.edificioId, nombre: e.nomEdificio }));
}