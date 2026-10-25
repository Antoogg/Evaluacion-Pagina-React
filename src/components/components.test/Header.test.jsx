import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from '../Header';

function renderizar(ruta = '/', props = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Header {...props} />
    </MemoryRouter>
  );
}

const navegacion = () => screen.getByRole('navigation', { name: 'Principal' });

describe('Header - contenido', () => {
  it('muestra el nombre de la empresa como enlace al inicio', () => {
    renderizar();
    expect(screen.getByRole('link', { name: /Acceso Seguro/ })).toHaveAttribute('href', '/');
    expect(screen.getByRole('heading', { level: 1, name: 'Acceso Seguro' })).toBeInTheDocument();
  });

  it('muestra los cuatro enlaces por defecto con su destino', () => {
    renderizar();
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Control Entradas-Salidas' })).toHaveAttribute('href', '/control');
    expect(screen.getByRole('link', { name: 'Iniciar Sesión' })).toHaveAttribute('href', '/login');
    expect(screen.getByRole('link', { name: 'Crear Cuenta' })).toHaveAttribute('href', '/registro');
  });

  it('acepta enlaces personalizados', () => {
    renderizar('/', { enlaces: [{ texto: 'Ayuda', href: '/ayuda' }] });
    expect(screen.getByRole('link', { name: 'Ayuda' })).toHaveAttribute('href', '/ayuda');
    expect(screen.queryByRole('link', { name: 'Inicio' })).not.toBeInTheDocument();
  });

  it('carga el logo desde un import (ruta absoluta, no relativa)', () => {
    renderizar();
    const logo = screen.getByAltText('Logo Acceso Seguro');
    // La ruta antigua "src/assets/..." fallaba en rutas anidadas
    expect(logo.getAttribute('src')).toMatch(/^(\/|data:)/);
  });
});

describe('Header - enlace activo', () => {
  it('marca "Inicio" como activo en "/"', () => {
    renderizar('/');
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
  });

  it('marca el enlace de la ruta actual y no "Inicio"', () => {
    renderizar('/control');
    const control = screen.getByRole('link', { name: 'Control Entradas-Salidas' });
    expect(control).toHaveClass('active');
    expect(control).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveClass('active');
  });

  it('cambia el enlace activo al navegar', async () => {
    const user = userEvent.setup();
    renderizar('/');
    await user.click(screen.getByRole('link', { name: 'Iniciar Sesión' }));
    expect(screen.getByRole('link', { name: 'Iniciar Sesión' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveClass('active');
  });
});

describe('Header - menú móvil', () => {
  it('empieza cerrado', () => {
    renderizar();
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false');
    expect(navegacion()).not.toHaveClass('activo');
  });

  it('el botón abre y cierra el menú', async () => {
    const user = userEvent.setup();
    renderizar();

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true');
    expect(navegacion()).toHaveClass('activo');

    await user.click(screen.getByRole('button', { name: 'Cerrar menú' }));
    expect(navegacion()).not.toHaveClass('activo');
  });

  it('el botón controla el menú por id', () => {
    renderizar();
    const boton = screen.getByRole('button', { name: 'Abrir menú' });
    expect(navegacion()).toHaveAttribute('id', boton.getAttribute('aria-controls'));
  });

  it('se cierra al elegir un enlace', async () => {
    const user = userEvent.setup();
    renderizar();

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    await user.click(screen.getByRole('link', { name: 'Control Entradas-Salidas' }));

    expect(navegacion()).not.toHaveClass('activo');
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument();
  });

  it('se cierra al hacer clic en el logo', async () => {
    const user = userEvent.setup();
    renderizar('/control');

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    await user.click(screen.getByRole('link', { name: /Acceso Seguro/ }));

    expect(navegacion()).not.toHaveClass('activo');
  });
});
