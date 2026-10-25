import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RecuperacionView from '../RecuperacionView';

function renderizar() {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <RecuperacionView />
    </MemoryRouter>
  );
  return { user };
}

const enviar = (user) => user.click(screen.getByRole('button', { name: 'Enviar Instrucciones' }));

describe('RecuperacionView', () => {
  it('muestra el formulario y el enlace para volver', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Recuperar Contraseña' })).toBeInTheDocument();
    expect(screen.getByLabelText('Correo Electrónico')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio de sesión' })).toHaveAttribute('href', '/login');
  });

  it('rechaza el envío con el correo vacío', async () => {
    const { user } = renderizar();
    await enviar(user);
    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();
    expect(screen.queryByText(/Se han enviado/)).not.toBeInTheDocument();
  });

  it('rechaza un dominio no permitido', async () => {
    const { user } = renderizar();
    await user.type(screen.getByLabelText('Correo Electrónico'), 'alguien@hotmail.com');
    await enviar(user);
    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();
    expect(screen.getByLabelText('Correo Electrónico')).toHaveClass('is-invalid');
  });

  it.each(['alguien@duoc.cl', 'profe@profesor.duoc.cl', 'persona@gmail.com'])('acepta %s', async (correo) => {
    const { user } = renderizar();
    await user.type(screen.getByLabelText('Correo Electrónico'), correo);
    await enviar(user);
    expect(screen.getByText('Se han enviado las instrucciones a tu correo.')).toBeInTheDocument();
  });

  it('el error desaparece al reenviar con un correo válido', async () => {
    const { user } = renderizar();
    await enviar(user);
    expect(screen.getByText(/Correo inválido/)).toBeInTheDocument();

    await user.type(screen.getByLabelText('Correo Electrónico'), 'alguien@duoc.cl');
    await enviar(user);
    expect(screen.queryByText(/Correo inválido/)).not.toBeInTheDocument();
    expect(screen.getByText(/Se han enviado/)).toBeInTheDocument();
  });


  it('el mensaje de éxito desaparece si el siguiente intento es inválido', async () => {
    const { user } = renderizar();
    await user.type(screen.getByLabelText('Correo Electrónico'), 'alguien@duoc.cl');
    await enviar(user);
    expect(screen.getByText(/Se han enviado/)).toBeInTheDocument();

    await user.clear(screen.getByLabelText('Correo Electrónico'));
    await user.type(screen.getByLabelText('Correo Electrónico'), 'otro@hotmail.com');
    await enviar(user);
    expect(screen.queryByText(/Se han enviado/)).not.toBeInTheDocument();
  });
});
