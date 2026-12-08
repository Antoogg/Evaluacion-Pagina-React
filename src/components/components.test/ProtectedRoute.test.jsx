import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../ProtectedRoute';
import { guardarSesion, logout } from '../../services/session';

function iniciarSesion(rol) {
  guardarSesion({ token: 'token-test', usuario: { nombre: 'Usuario Test', rol } });
}

function renderizar(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/" element={<p>Pantalla inicio</p>} />
        <Route path="/login" element={<p>Pantalla login</p>} />

        <Route element={<ProtectedRoute roles={['Administrador', 'Guardia']} />}>
          <Route path="/privada" element={<p>Contenido privado</p>} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/cualquiera" element={<p>Contenido para cualquier usuario</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  logout();
});

describe('ProtectedRoute - con roles', () => {
  it('sin sesión redirige al login', () => {
    renderizar('/privada');
    expect(screen.getByText('Pantalla login')).toBeInTheDocument();
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
  });

  it('un Administrador accede', () => {
    iniciarSesion('Administrador');
    renderizar('/privada');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  it('un Guardia accede', () => {
    iniciarSesion('Guardia');
    renderizar('/privada');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  it('un Empleado es enviado al inicio', () => {
    iniciarSesion('Empleado');
    renderizar('/privada');
    expect(screen.getByText('Pantalla inicio')).toBeInTheDocument();
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
  });
});

describe('ProtectedRoute - sin roles', () => {
  it('sin sesión redirige al login', () => {
    renderizar('/cualquiera');
    expect(screen.getByText('Pantalla login')).toBeInTheDocument();
  });

  it('cualquier usuario con sesión accede', () => {
    iniciarSesion('Empleado');
    renderizar('/cualquiera');
    expect(screen.getByText('Contenido para cualquier usuario')).toBeInTheDocument();
  });
});
