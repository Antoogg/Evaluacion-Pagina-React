import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import InicioView from '../InicioView';

function renderizar() {
  return render(
    <MemoryRouter>
      <InicioView />
    </MemoryRouter>
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 9, 25, 9, 5, 7));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('InicioView', () => {
  it('muestra el título y el estado del sistema', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Portal de Control de Acceso' })).toBeInTheDocument();
    expect(screen.getByText(/Sistema Operativo/)).toBeInTheDocument();
  });

  it('muestra la hora actual con formato HH:MM:SS', () => {
    renderizar();
    expect(screen.getByText('09:05:07')).toBeInTheDocument();
  });

  it('actualiza el reloj cada segundo', () => {
    renderizar();
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('09:05:08')).toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByText('09:05:11')).toBeInTheDocument();
  });

  it('rellena con ceros las horas, minutos y segundos de un dígito', () => {
    vi.setSystemTime(new Date(2026, 0, 2, 0, 0, 0));
    renderizar();
    expect(screen.getByText('00:00:00')).toBeInTheDocument();
  });

  it('pasa de 23:59:59 a 00:00:00', () => {
    vi.setSystemTime(new Date(2026, 0, 2, 23, 59, 59));
    renderizar();
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('00:00:00')).toBeInTheDocument();
  });

  it('detiene el reloj al salir de la página', () => {
    const { unmount } = renderizar();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('ofrece tres accesos con sus destinos', () => {
    renderizar();
    expect(screen.getByRole('link', { name: 'Ir a Control' })).toHaveAttribute('href', '/control');
    expect(screen.getByRole('link', { name: 'Registrar Cuenta' })).toHaveAttribute('href', '/registro');
    expect(screen.getByRole('link', { name: 'Iniciar Sesión' })).toHaveAttribute('href', '/login');
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });
});
