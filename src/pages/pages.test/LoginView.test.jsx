import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LoginView from '../LoginView';
import { login } from '../../services/authService';

vi.mock('../../services/authService', () => ({ login: vi.fn() }));

function renderizar() {
  const user = userEvent.setup({ delay: null });
  render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginView />} />
        <Route path="/" element={<p>Pantalla inicio</p>} />
        <Route path="/control" element={<p>Pantalla control</p>} />
      </Routes>
    </MemoryRouter>
  );
  return user;
}

async function ingresar(user, usuario, clave) {
  if (usuario) await user.type(screen.getByLabelText('RUT o Correo'), usuario);
  if (clave) await user.type(screen.getByLabelText('Contraseña'), clave);
  await user.click(screen.getByRole('button', { name: 'Ingresar' }));
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

describe('LoginView', () => {
  it('valida campos vacíos sin llamar al servicio', async () => {
    await ingresar(renderizar());
    expect(screen.getByText('Ingresa tu RUT o correo.')).toBeInTheDocument();
    expect(screen.getByText('Ingresa tu contraseña.')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('rechaza un correo de dominio no permitido y un RUT inválido', async () => {
    const user = renderizar();
    await ingresar(user, 'ana@hotmail.com', '1234');
    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText('RUT o Correo'));
    await user.type(screen.getByLabelText('RUT o Correo'), '123');
    await user.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(screen.getByText(/RUT inválido/)).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('muestra el enlace para recuperar contraseña', () => {
    renderizar();
    expect(screen.getByRole('link', { name: '¿Olvidaste tu contraseña?' })).toHaveAttribute('href', '/recuperar');
  });

  it('normaliza el RUT antes de enviarlo', async () => {
    login.mockResolvedValue({ nombre: 'Ana', rol: 'Empleado' });
    await ingresar(renderizar(), '17.252.043-k', '1234');
    expect(login).toHaveBeenCalledWith('17252043K', '1234');
  });

  it('muestra el error del servidor', async () => {
    login.mockRejectedValue(new Error('Correo o contraseña incorrectas'));
    await ingresar(renderizar(), 'admin@duoc.cl', 'mala');
    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectas');
  });

  it.each([
    ['Administrador', 'Pantalla control'],
    ['Guardia', 'Pantalla control'],
    ['Empleado', 'Pantalla inicio'],
  ])('redirige a %s', async (rol, destino) => {
    login.mockResolvedValue({ nombre: 'Ana', rol });
    await ingresar(renderizar(), 'ana@duoc.cl', '1234');
    await screen.findByRole('alert');
    act(() => { vi.advanceTimersByTime(1500); });
    expect(screen.getByText(destino)).toBeInTheDocument();
  });
});