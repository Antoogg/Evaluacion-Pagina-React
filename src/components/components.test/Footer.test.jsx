import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer', () => {
  it('es el pie de página de la aplicación', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('muestra el nombre y la descripción del sistema', () => {
    render(<Footer />);
    expect(screen.getByRole('heading', { name: 'Acceso Seguro' })).toBeInTheDocument();
    expect(screen.getByText(/Sistema de Gestión de Entradas, Salidas y Asistencia/)).toBeInTheDocument();
  });

  it('muestra teléfono y dirección de contacto', () => {
    render(<Footer />);
    expect(screen.getByText(/\+56 2 2345 6789/)).toBeInTheDocument();
    expect(screen.getByText(/Av\. España 485, Santiago, Chile/)).toBeInTheDocument();
  });

  it('muestra el año actual en el copyright', () => {
    render(<Footer />);
    const anio = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${anio} Acceso Seguro\\. Todos los derechos reservados\\.`))).toBeInTheDocument();
  });
});
