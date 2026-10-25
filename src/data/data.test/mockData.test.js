import { describe, it, expect, beforeEach } from 'vitest';
import { login, logout, getSesion, getUsuarioLogueado, crearUsuario } from '../mockData';

beforeEach(() => {
  logout();
});

describe('login', () => {
  it('inicia sesión con el correo', () => {
    const usuario = login('admin@duoc.cl', '1234');
    expect(usuario).toMatchObject({ nombre: 'Admin Sistema', rol: 'Administrador' });
    expect(getSesion()).toEqual(usuario);
  });

  it('inicia sesión con el RUT', () => {
    const usuario = login('719676767', '1234');
    expect(usuario).toMatchObject({ nombre: 'Guardia Seguridad', rol: 'Guardia' });
  });

  it('rechaza una contraseña incorrecta y no deja sesión', () => {
    expect(login('admin@duoc.cl', 'mala')).toBeNull();
    expect(getSesion()).toBeNull();
  });

  it('rechaza un usuario que no existe', () => {
    expect(login('nadie@duoc.cl', '1234')).toBeNull();
    expect(getSesion()).toBeNull();
  });

  it('un intento fallido no cierra la sesión que ya estaba abierta', () => {
    login('admin@duoc.cl', '1234');
    login('admin@duoc.cl', 'mala');
    expect(getSesion().email).toBe('admin@duoc.cl');
  });
});

describe('sesión', () => {
  it('no hay sesión al inicio', () => {
    expect(getSesion()).toBeNull();
    expect(getUsuarioLogueado()).toBeNull();
  });

  it('getUsuarioLogueado devuelve lo mismo que getSesion', () => {
    login('guardia@duoc.cl', '1234');
    expect(getUsuarioLogueado()).toBe(getSesion());
  });

  it('logout borra la sesión', () => {
    login('admin@duoc.cl', '1234');
    logout();
    expect(getSesion()).toBeNull();
  });
});

describe('crearUsuario', () => {
  it('agrega un usuario que luego puede iniciar sesión', () => {
    const nuevo = { rut: '111111111', nombre: 'Nuevo Usuario', email: 'nuevo.mock@duoc.cl', pass: 'abcd', rol: 'Empleado' };
    expect(crearUsuario(nuevo)).toEqual(nuevo);
    expect(login('nuevo.mock@duoc.cl', 'abcd')).toMatchObject({ nombre: 'Nuevo Usuario', rol: 'Empleado' });
  });

  // Reglas pendientes de implementar:
  it.todo('rechaza un RUT que ya está registrado');
  it.todo('rechaza un correo que ya está registrado');
});
