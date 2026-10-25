import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import RegistroView from '../RegistroView';
import { login, logout } from '../../data/mockData';

function renderizar() {
  const user = userEvent.setup({ delay: null });
  render(
    <MemoryRouter initialEntries={['/registro']}>
      <Routes>
        <Route path="/registro" element={<RegistroView />} />
        <Route path="/login" element={<p>Pantalla login</p>} />
      </Routes>
    </MemoryRouter>
  );
  return { user };
}

async function completar(user, { rut = '17252043K', nombre = 'Ana Torres', email = 'ana@duoc.cl', pass = '1234' } = {}) {
  if (rut) await user.type(screen.getByLabelText('RUT'), rut);
  if (nombre) await user.type(screen.getByLabelText('Nombre Completo'), nombre);
  if (email) await user.type(screen.getByLabelText('Correo Electrónico'), email);
  if (pass) await user.type(screen.getByLabelText('Contraseña'), pass);
}

const registrarse = (user) => user.click(screen.getByRole('button', { name: 'Registrarse' }));

beforeEach(() => {
  logout();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('RegistroView - render', () => {
  it('muestra los cuatro campos y el enlace al login', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Crear Cuenta' })).toBeInTheDocument();
    for (const campo of ['RUT', 'Nombre Completo', 'Correo Electrónico', 'Contraseña']) {
      expect(screen.getByLabelText(campo)).toBeInTheDocument();
    }
    expect(screen.getByLabelText('Contraseña')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('link', { name: 'Inicia Sesión' })).toHaveAttribute('href', '/login');
  });
});

describe('RegistroView - validación', () => {
  it('muestra un error por cada campo vacío', async () => {
    const { user } = renderizar();
    await registrarse(user);

    expect(screen.getByText('RUT inválido')).toBeInTheDocument();
    expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument();
    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();
    expect(screen.getByText('La clave debe tener entre 4 y 10 caracteres')).toBeInTheDocument();
    expect(screen.queryByText(/Cuenta creada/)).not.toBeInTheDocument();
  });

  it('rechaza un correo con dominio no permitido', async () => {
    const { user } = renderizar();
    await completar(user, { email: 'ana@hotmail.com' });
    await registrarse(user);

    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();
    expect(screen.queryByText('RUT inválido')).not.toBeInTheDocument();
  });

  it('rechaza una clave demasiado corta', async () => {
    const { user } = renderizar();
    await completar(user, { pass: '123' });
    await registrarse(user);
    expect(screen.getByText('La clave debe tener entre 4 y 10 caracteres')).toBeInTheDocument();
  });

  it('rechaza un RUT con letras', async () => {
    const { user } = renderizar();
    await completar(user, { rut: 'abcdefghi' });
    await registrarse(user);
    expect(screen.getByText('RUT inválido')).toBeInTheDocument();
  });

  it('marca los campos con error', async () => {
    const { user } = renderizar();
    await registrarse(user);
    expect(screen.getByLabelText('RUT')).toHaveClass('is-invalid');
    expect(screen.getByLabelText('Nombre Completo')).toHaveClass('is-invalid');
  });

  it('el error de un campo desaparece cuando el usuario escribe en él', async () => {
    const { user } = renderizar();
    await registrarse(user);
    await user.type(screen.getByLabelText('Nombre Completo'), 'A');

    expect(screen.queryByText('El nombre es obligatorio')).not.toBeInTheDocument();
    expect(screen.getByText('RUT inválido')).toBeInTheDocument(); // los demás siguen
  });
});

describe('RegistroView - registro correcto', () => {
  it('crea la cuenta, avisa y redirige al login tras 1,5 s', async () => {
    const { user } = renderizar();
    await completar(user, { email: 'registro.exito@duoc.cl' });
    await registrarse(user);

    expect(screen.getByRole('alert')).toHaveTextContent('Cuenta creada con éxito. Redirigiendo...');
    expect(screen.queryByText('Pantalla login')).not.toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1500); });
    expect(screen.getByText('Pantalla login')).toBeInTheDocument();
  });

  it('la cuenta nueva puede iniciar sesión y es Empleado', async () => {
    const { user } = renderizar();
    await completar(user, { rut: '181818181', nombre: 'Luis Vera', email: 'luis.vera@gmail.com', pass: 'clave1' });
    await registrarse(user);

    expect(login('luis.vera@gmail.com', 'clave1')).toMatchObject({ nombre: 'Luis Vera', rol: 'Empleado' });
  });

});
