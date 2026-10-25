import { describe, it, expect, beforeEach } from 'vitest';
import {
  EDIFICIOS,
  obtenerDatos,
  obtenerPersonas,
  crearPersona,
  actualizarPersona,
  eliminarPersona,
  registrarMovimiento,
  reiniciarDatos,
} from '../edificiosData';

beforeEach(() => {
  reiniciarDatos();
});

describe('datos iniciales', () => {
  it('tiene 4 edificios y datos para cada uno', () => {
    expect(EDIFICIOS).toHaveLength(4);
    const datos = obtenerDatos();
    for (const ed of EDIFICIOS) {
      expect(Array.isArray(datos[ed.id])).toBe(true);
    }
  });

  it('obtenerDatos devuelve una copia: modificarla no altera la base', () => {
    const copia = obtenerDatos();
    copia.ED001.push({ nombre: 'X', rut: '1', estado: 'Dentro', hora: '00:00' });
    copia.ED001[0].nombre = 'Cambiado';
    expect(obtenerDatos().ED001).toHaveLength(3);
    expect(obtenerDatos().ED001[0].nombre).toBe('Juan Pérez');
  });
});

describe('obtenerPersonas', () => {
  it('devuelve las personas del edificio', () => {
    expect(obtenerPersonas('ED002')).toHaveLength(2);
  });

  it('lanza error si el edificio no existe', () => {
    expect(() => obtenerPersonas('ED999')).toThrow('El edificio ED999 no existe');
  });
});

describe('crearPersona', () => {
  it('agrega una persona nueva', () => {
    const persona = { nombre: 'Nueva', rut: '111111111', estado: 'Dentro', hora: '09:00' };
    crearPersona('ED001', persona);
    expect(obtenerPersonas('ED001')).toContainEqual(persona);
  });

  it('rechaza un RUT repetido en el mismo edificio', () => {
    expect(() =>
      crearPersona('ED001', { nombre: 'Otra', rut: '223162485', estado: 'Dentro', hora: '09:00' })
    ).toThrow('ya existe en ED001');
  });

  it('permite el mismo RUT en otro edificio', () => {
    expect(() =>
      crearPersona('ED002', { nombre: 'Juan', rut: '223162485', estado: 'Dentro', hora: '09:00' })
    ).not.toThrow();
  });
});

describe('actualizarPersona', () => {
  it('modifica solo los campos indicados', () => {
    actualizarPersona('ED001', '223162485', { estado: 'Fuera' });
    const juan = obtenerPersonas('ED001').find((p) => p.rut === '223162485');
    expect(juan).toMatchObject({ nombre: 'Juan Pérez', estado: 'Fuera', hora: '08:30' });
  });

  it('lanza error si la persona no existe', () => {
    expect(() => actualizarPersona('ED001', '000', { estado: 'Fuera' })).toThrow('No existe la persona');
  });
});

describe('eliminarPersona', () => {
  it('devuelve true y quita a la persona', () => {
    expect(eliminarPersona('ED001', '223162485')).toBe(true);
    expect(obtenerPersonas('ED001')).toHaveLength(2);
  });

  it('devuelve false si no había nadie con ese RUT', () => {
    expect(eliminarPersona('ED001', '000')).toBe(false);
  });
});

describe('registrarMovimiento', () => {
  it('crea a la persona si no existe, por defecto como no visitante', () => {
    registrarMovimiento('ED003', { nombre: 'Nuevo', rut: '999999999', estado: 'Dentro', hora: '10:15' });
    expect(obtenerPersonas('ED003')).toContainEqual({
      nombre: 'Nuevo', rut: '999999999', estado: 'Dentro', hora: '10:15', visitante: false,
    });
  });

  it('guarda si la persona es visitante', () => {
    registrarMovimiento('ED003', { nombre: 'Visita', rut: '888888888', estado: 'Dentro', hora: '10:20', visitante: true });
    expect(obtenerPersonas('ED003').find((p) => p.rut === '888888888').visitante).toBe(true);
  });

  it('actualiza estado y hora si el RUT ya existe, sin duplicar', () => {
    registrarMovimiento('ED001', { nombre: 'Juan Pérez', rut: '223162485', estado: 'Fuera', hora: '18:00' });
    const personas = obtenerPersonas('ED001');
    expect(personas).toHaveLength(3);
    expect(personas.find((p) => p.rut === '223162485')).toMatchObject({ estado: 'Fuera', hora: '18:00' });
  });

  it('actualiza el campo visitante cuando el RUT ya existe', () => {
    registrarMovimiento('ED001', { nombre: 'Juan Pérez', rut: '223162485', estado: 'Fuera', hora: '18:00', visitante: true });
    expect(obtenerPersonas('ED001').find((p) => p.rut === '223162485').visitante).toBe(true);
  });

  it('lanza error con un edificio inexistente', () => {
    expect(() =>
      registrarMovimiento('ED999', { nombre: 'X', rut: '1', estado: 'Dentro', hora: '10:00' })
    ).toThrow('no existe');
  });

  // Reglas de negocio pendientes de implementar:
  it.todo('rechaza una salida de alguien que nunca entró');
  it.todo('rechaza una entrada de alguien que ya está dentro');
  it.todo('no permite estar dentro de dos edificios a la vez');
});

describe('reiniciarDatos', () => {
  it('restaura los datos originales', () => {
    eliminarPersona('ED001', '223162485');
    reiniciarDatos();
    expect(obtenerPersonas('ED001')).toHaveLength(3);
  });
});
