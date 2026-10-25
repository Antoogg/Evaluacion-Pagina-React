import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LoginView from '../LoginView';
import { logout, getSesion } from '../../data/mockData';

function renderizar() {
  const user = userEvent.setup({ delay: null });
  render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginView />} />
        <Route path="/" element={<p>Pantalla inicio</p>} />
        <Route path="/control" element={<p>Pantalla control</p>} />
        <Route path="/registro" element={<p>Pantalla registro</p>} />
        <Route path="/recuperar" element={<p>Pantalla recuperar</p>} />
      </Routes>
    </MemoryRouter>
  );
  return { user };
}

async function iniciarSesion(user, usuario, clave) {
  if (usuario) await user.type(screen.getByLabelText('Usuario o RUT'), usuario);
  if (clave) await user.type(screen.getByLabelText('Contraseña'), clave);
  await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }));
}

const esperarRedireccion = () => act(() => { vi.advanceTimersByTime(1500); });

beforeEach(() => {
  logout();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('LoginView - render', () => {
  it('muestra el formulario y los enlaces auxiliares', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Inicio de Sesión' })).toBeInTheDocument();
    expect(screen.getByLabelText('Usuario o RUT')).toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('link', { name: '¿Olvidaste tu contraseña?' })).toHaveAttribute('href', '/recuperar');
    expect(screen.getByRole('link', { name: 'Regístrate' })).toHaveAttribute('href', '/registro');
  });

  it('no muestra mensajes al inicio', () => {
    renderizar();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('LoginView - errores', () => {
  it('pide completar los campos si están vacíos', async () => {
    const { user } = renderizar();
    await iniciarSesion(user);
    expect(screen.getByRole('alert')).toHaveTextContent('Por favor, completa todos los campos.');
    expect(getSesion()).toBeNull();
  });

  it('pide completar la contraseña si solo hay usuario', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'admin@duoc.cl');
    expect(screen.getByRole('alert')).toHaveTextContent('Por favor, completa todos los campos.');
  });

  it('trata los espacios como campo vacío', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, '   ', '   ');
    expect(screen.getByRole('alert')).toHaveTextContent('Por favor, completa todos los campos.');
  });

  it('avisa si las credenciales son incorrectas', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'admin@duoc.cl', 'mala');
    expect(screen.getByRole('alert')).toHaveTextContent('RUT/Usuario o contraseña incorrectos.');
    expect(screen.getByRole('alert')).toHaveClass('alert-danger');
    expect(getSesion()).toBeNull();
    expect(screen.queryByText('Pantalla control')).not.toBeInTheDocument();
  });
});

describe('LoginView - ingreso correcto', () => {
  it('saluda por el nombre y deja la sesión abierta', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'admin@duoc.cl', '1234');
    expect(screen.getByRole('alert')).toHaveTextContent('¡Bienvenido/a, Admin Sistema! Redirigiendo...');
    expect(screen.getByRole('alert')).toHaveClass('alert-success');
    expect(getSesion()).toMatchObject({ rol: 'Administrador' });
  });

  it('el Administrador va al panel de control tras 1,5 s', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'admin@duoc.cl', '1234');

    act(() => { vi.advanceTimersByTime(1499); });
    expect(screen.queryByText('Pantalla control')).not.toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1); });
    expect(screen.getByText('Pantalla control')).toBeInTheDocument();
  });

  it('el Guardia también va al panel de control', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'guardia@duoc.cl', '1234');
    esperarRedireccion();
    expect(screen.getByText('Pantalla control')).toBeInTheDocument();
  });

  it('el Empleado va al inicio', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'empleado@duoc.cl', '1234');
    esperarRedireccion();
    expect(screen.getByText('Pantalla inicio')).toBeInTheDocument();
  });

  it('permite ingresar con el RUT', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, '719676767', '1234');
    expect(screen.getByRole('alert')).toHaveTextContent('Guardia Seguridad');
  });

  it('un error anterior desaparece al reintentar con datos correctos', async () => {
    const { user } = renderizar();
    await iniciarSesion(user, 'admin@duoc.cl', 'mala');
    expect(screen.getByRole('alert')).toHaveClass('alert-danger');

    await user.clear(screen.getByLabelText('Contraseña'));
    await user.type(screen.getByLabelText('Contraseña'), '1234');
    await user.click(screen.getByRole('button', { name: 'Iniciar Sesión' }));
    expect(screen.getByRole('alert')).toHaveClass('alert-success');
  });
});
