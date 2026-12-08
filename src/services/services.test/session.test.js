import { describe, it, expect, beforeEach } from 'vitest';
import { guardarSesion, getSesion, getSession, getToken, logout } from '../session';

beforeEach(() => {
  sessionStorage.clear();
});

describe('session', () => {
  it('devuelve null cuando no hay sesión guardada', () => {
    expect(getSesion()).toBeNull();
    expect(getSession()).toBeNull();
    expect(getToken()).toBeNull();
  });

  it.each([
    ['ADMINISTRADOR', 'Administrador'],
    ['JEFE_OPERACIONES', 'Jefe de Operaciones'],
    ['SUPERVISOR', 'Supervisor'],
    ['GUARDIA', 'Guardia'],
    ['EMPLEADO', 'Empleado'],
    ['OtroRol', 'OtroRol'],
  ])('guarda el token y mapea el rol %s a %s', (rolEntrada, rolEsperado) => {
    guardarSesion({
      token: 'jwt-123',
      usuario: { nombre: 'Ana', rol: rolEntrada },
    });

    expect(getToken()).toBe('jwt-123');
    expect(getSesion()).toEqual({ nombre: 'Ana', rol: rolEsperado });
    expect(getSession()).toEqual({ nombre: 'Ana', rol: rolEsperado });
  });

  it('logout elimina la sesión de sessionStorage', () => {
    guardarSesion({ token: 'jwt-123', usuario: { nombre: 'Ana', rol: 'GUARDIA' } });
    logout();
    expect(getSesion()).toBeNull();
    expect(getToken()).toBeNull();
  });

  it('maneja JSON corrupto en sessionStorage sin lanzar excepción', () => {
    sessionStorage.setItem('sesion', '{invalido');
    expect(getSesion()).toBeNull();
    expect(getToken()).toBeNull();
  });
});
