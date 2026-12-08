import { describe, it, expect } from 'vitest';
import {
  normalizarRut,
  validarMovimiento,
  validarRut,
  validarCorreo,
  validarClave,
  esEntrada,
} from './validators';

describe('normalizarRut', () => {
  it('elimina espacios, puntos y guion y convierte la K a mayúscula', () => {
    expect(normalizarRut(' 12.345.678-k ')).toBe('12345678K');
  });

  it('devuelve cadena vacía si no recibe texto', () => {
    expect(normalizarRut(null)).toBe('');
    expect(normalizarRut(12345678)).toBe('');
  });
});

describe('validarMovimiento', () => {
  it('no devuelve errores con datos válidos', () => {
    const errores = validarMovimiento({ nombre: 'Juan Pérez', rut: '123456789', idEdificio: 'ED001' });
    expect(errores).toEqual({});
  });

  it('acepta RUT de 8 o 9 caracteres', () => {
    expect(validarMovimiento({ nombre: 'Ana', rut: '12345678', idEdificio: 'ED001' })).toEqual({});
    expect(validarMovimiento({ nombre: 'Ana', rut: '12.345.678-k', idEdificio: 'ED001' })).toEqual({});
  });

  it('exige nombre, RUT y edificio cuando todo está vacío', () => {
    const errores = validarMovimiento({ nombre: '', rut: '', idEdificio: '' });
    expect(errores).toEqual({
      nombre: 'Tienes que agregar un nombre.',
      rut: 'Tienes que agregar un RUT.',
      edificio: 'Tienes que escoger un edificio.',
    });
  });

  it('trata un nombre de solo espacios como vacío', () => {
    const errores = validarMovimiento({ nombre: '   ', rut: '123456789', idEdificio: 'ED001' });
    expect(errores.nombre).toBe('Tienes que agregar un nombre.');
  });

  it('rechaza un nombre de menos de 2 caracteres', () => {
    const errores = validarMovimiento({ nombre: 'A', rut: '123456789', idEdificio: 'ED001' });
    expect(errores.nombre).toBe('El nombre debe tener al menos 2 caracteres.');
  });

  it.each(['1234567', '1234567890', 'abcdefghi'])('rechaza RUT inválido (%s)', (rut) => {
    const errores = validarMovimiento({ nombre: 'Ana', rut, idEdificio: 'ED001' });
    expect(errores.rut).toBe('RUT inválido (8 o 9 caracteres sin puntos ni guion, ej: 123456789).');
  });

  it('ignora espacios alrededor del RUT', () => {
    const errores = validarMovimiento({ nombre: 'Ana', rut: ' 123456789 ', idEdificio: 'ED001' });
    expect(errores.rut).toBeUndefined();
  });
});

describe('esEntrada', () => {
  it.each(['Entrada', 'EntradaVisitante'])('%s es entrada', (tipo) => {
    expect(esEntrada(tipo)).toBe(true);
  });

  it.each(['Salida', 'SalidaVisitante'])('%s no es entrada', (tipo) => {
    expect(esEntrada(tipo)).toBe(false);
  });
});

describe('validarRut', () => {
  it('acepta RUT de 8 o 9 dígitos', () => {
    expect(validarRut('12345678')).toBe(true);
    expect(validarRut('123456789')).toBe(true);
  });

  it('limpia puntos y guion antes de contar', () => {
    expect(validarRut('12.345.678-9')).toBe(true);
  });

  it('acepta dígito verificador K', () => {
    expect(validarRut('1234567K')).toBe(true);
  });

  it('rechaza valores muy cortos, vacíos o que no son texto', () => {
    expect(validarRut('1234567')).toBe(false);
    expect(validarRut('')).toBe(false);
    expect(validarRut(null)).toBe(false);
    expect(validarRut(123456789)).toBe(false);
  });
});

describe('validarCorreo', () => {
  it('acepta los dominios permitidos sin importar mayúsculas', () => {
    expect(validarCorreo('a@duoc.cl')).toBe(true);
    expect(validarCorreo('a@profesor.duoc.cl')).toBe(true);
    expect(validarCorreo('A@GMAIL.COM')).toBe(true);
  });

  it('rechaza otros dominios, formatos inválidos y vacíos', () => {
    expect(validarCorreo('a@hotmail.com')).toBe(false);
    expect(validarCorreo('@duoc.cl')).toBe(false);
    expect(validarCorreo('')).toBe(false);
    expect(validarCorreo(null)).toBe(false);
  });
});

describe('validarClave', () => {
  it('acepta entre 4 y 10 caracteres', () => {
    expect(validarClave('1234')).toBe(true);
    expect(validarClave('1234567890')).toBe(true);
  });

  it('rechaza fuera de rango, solo espacios o vacía', () => {
    expect(validarClave('123')).toBe(false);
    expect(validarClave('12345678901')).toBe(false);
    expect(validarClave('    ')).toBe(false);
    expect(validarClave('')).toBe(false);
    expect(validarClave(null)).toBe(false);
  });
});
