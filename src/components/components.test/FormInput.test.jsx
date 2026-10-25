import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormInput from '../FormInput';

function renderizar(props = {}) {
  const onChange = vi.fn();
  render(<FormInput label="Correo" name="email" value="" onChange={onChange} {...props} />);
  return { onChange };
}

describe('FormInput', () => {
  it('asocia la etiqueta con el campo', () => {
    renderizar();
    const campo = screen.getByLabelText('Correo');
    expect(campo).toHaveAttribute('id', 'email');
    expect(campo).toHaveAttribute('name', 'email');
  });

  it('es de tipo texto por defecto y acepta otro tipo', () => {
    renderizar();
    expect(screen.getByLabelText('Correo')).toHaveAttribute('type', 'text');
  });

  it('usa el tipo indicado', () => {
    renderizar({ label: 'Clave', name: 'pass', type: 'password' });
    expect(screen.getByLabelText('Clave')).toHaveAttribute('type', 'password');
  });

  it('muestra el valor y el placeholder', () => {
    renderizar({ value: 'a@duoc.cl', placeholder: 'ejemplo@duoc.cl' });
    expect(screen.getByLabelText('Correo')).toHaveValue('a@duoc.cl');
    expect(screen.getByPlaceholderText('ejemplo@duoc.cl')).toBeInTheDocument();
  });

  it('avisa cada vez que el usuario escribe', async () => {
    const user = userEvent.setup();
    const { onChange } = renderizar();
    await user.type(screen.getByLabelText('Correo'), 'ab');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('sin error no marca el campo ni muestra mensaje', () => {
    const { container } = render(<FormInput label="Correo" name="email" value="" onChange={() => { }} />);
    expect(screen.getByLabelText('Correo')).not.toHaveClass('is-invalid');
    expect(container.querySelector('.invalid-feedback')).toBeNull();
  });

  it('con error marca el campo y muestra el mensaje', () => {
    renderizar({ error: 'Correo inválido' });
    expect(screen.getByLabelText('Correo')).toHaveClass('is-invalid');
    expect(screen.getByText('Correo inválido')).toHaveClass('invalid-feedback');
  });
});
