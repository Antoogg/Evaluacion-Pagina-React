import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { login, logout } from './data/mockData';

function renderizar(ruta = '/') {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>
  );
  return { user };
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }));

beforeEach(() => {
  logout();
});

describe('App - estructura', () => {
  it('muestra el encabezado y el pie de página en todas las páginas', () => {
    renderizar('/login');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});

describe('App - rutas públicas', () => {
  it.each([
    ['/', 'Portal de Control de Acceso'],
    ['/login', 'Inicio de Sesión'],
    ['/registro', 'Crear Cuenta'],
    ['/recuperar', 'Recuperar Contraseña'],
  ])('%s muestra "%s"', (ruta, titulo) => {
    renderizar(ruta);
    expect(screen.getByRole('heading', { name: titulo })).toBeInTheDocument();
  });
});

describe('App - /control está protegida', () => {
  const Control = 'Panel de Control de Entradas y Salidas';

  it('sin sesión redirige al login', () => {
    renderizar('/control');
    expect(screen.getByRole('heading', { name: 'Inicio de Sesión' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: Control })).not.toBeInTheDocument();
  });

  it('Empleado es enviado al inicio', () => {
    login('empleado@duoc.cl', '1234');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: Control })).not.toBeInTheDocument();
  });

  it('Guardia accede al Control', () => {
    login('guardia@duoc.cl', '1234');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: Control })).toBeInTheDocument();
  });

  it('Administrador accede al Control', () => {
    login('admin@duoc.cl', '1234');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: Control })).toBeInTheDocument();
  });
});

describe('App - navegación', () => {
  it('el menú lleva a cada página', async () => {
    const { user } = renderizar('/');

    await user.click(menu().getByRole('link', { name: 'Iniciar Sesión' }));
    expect(screen.getByRole('heading', { name: 'Inicio de Sesión' })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Crear Cuenta' }));
    expect(screen.getByRole('heading', { name: 'Crear Cuenta' })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Inicio' }));
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
  });

  it('la sesión se mantiene al navegar entre páginas', async () => {
    login('admin@duoc.cl', '1234');
    const { user } = renderizar('/');

    await user.click(menu().getByRole('link', { name: 'Control Entradas-Salidas' }));
    expect(screen.getByRole('heading', { name: 'Panel de Control de Entradas y Salidas' })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Inicio' }));
    await user.click(menu().getByRole('link', { name: 'Control Entradas-Salidas' }));
    expect(screen.getByRole('heading', { name: 'Panel de Control de Entradas y Salidas' })).toBeInTheDocument();
  });

});
