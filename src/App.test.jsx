import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { guardarSesion, logout } from './services/session';
import { listarEdificios } from './services/edificioService';
import { obtenerDatos } from './services/personaService';

vi.mock('./services/edificioService');
vi.mock('./services/personaService');

function iniciarSesion(rol) {
  guardarSesion({ token: 'token-test', usuario: { nombre: 'Usuario Test', rol } });
}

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
  vi.resetAllMocks();
  logout();
  listarEdificios.mockResolvedValue([{ id: 'ED001', nombre: 'Torre Central' }]);
  obtenerDatos.mockResolvedValue({ ED001: [] });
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
    ['/login', 'Iniciar Sesión'],
    ['/registro', 'Crear Cuenta'],
    ['/recuperar', 'Recuperar Contraseña'],
  ])('%s muestra "%s"', (ruta, titulo) => {
    renderizar(ruta);
    expect(screen.getByRole('heading', { name: titulo })).toBeInTheDocument();
  });

  it('una ruta desconocida redirige al inicio', () => {
    renderizar('/ruta-inexistente');
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
  });
});

describe('App - /control está protegida', () => {
  const Control = 'Panel de Control de Entradas y Salidas';

  it('sin sesión redirige al login', () => {
    renderizar('/control');
    expect(screen.getByRole('heading', { name: 'Iniciar Sesión' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: Control })).not.toBeInTheDocument();
  });

  it('Empleado es enviado al inicio', () => {
    iniciarSesion('Empleado');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: Control })).not.toBeInTheDocument();
  });

  it('Guardia accede al Control', async () => {
    iniciarSesion('Guardia');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: Control })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /ED001/i })).toBeInTheDocument();
  });

  it('Administrador accede al Control', async () => {
    iniciarSesion('Administrador');
    renderizar('/control');
    expect(screen.getByRole('heading', { name: Control })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /ED001/i })).toBeInTheDocument();
  });
});

describe('App - navegación', () => {
  it('el menú lleva a cada página', async () => {
    const { user } = renderizar('/');

    await user.click(menu().getByRole('link', { name: 'Ingresar' }));
    expect(screen.getByRole('heading', { name: 'Iniciar Sesión' })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Registrarse' }));
    expect(screen.getByRole('heading', { name: 'Crear Cuenta' })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Inicio' }));
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
  });

  it('la sesión se mantiene al navegar entre páginas', async () => {
    iniciarSesion('Administrador');
    const { user } = renderizar('/');

    await user.click(menu().getByRole('link', { name: 'Control Entradas-Salidas' }));
    expect(screen.getByRole('heading', { name: 'Panel de Control de Entradas y Salidas' })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /ED001/i })).toBeInTheDocument();

    await user.click(menu().getByRole('link', { name: 'Inicio' }));
    await user.click(menu().getByRole('link', { name: 'Control Entradas-Salidas' }));
    expect(screen.getByRole('heading', { name: 'Panel de Control de Entradas y Salidas' })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /ED001/i })).toBeInTheDocument();
  });
});
