import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ControlView from '../ControlView';
import { reiniciarDatos } from '../../data/edificiosData';

beforeEach(() => {
  reiniciarDatos();
});

async function registrar(user, { nombre, rut, edificio, accion = 'Entrada', visitante = false }) {
  await user.type(screen.getByLabelText('Nombre Completo'), nombre);
  await user.type(screen.getByLabelText('RUT'), rut);
  await user.selectOptions(screen.getByLabelText('Edificio'), edificio);
  await user.click(screen.getByLabelText(accion));
  if (visitante) await user.click(screen.getByRole('switch', { name: /visitante/i }));
  await user.click(screen.getByRole('button', { name: 'Registrar Movimiento' }));
}

const boton = (id) => screen.getByRole('button', { name: new RegExp(id) });
const tarjeta = (titulo) => screen.getByText(titulo).parentElement;

describe('ControlView - vista inicial', () => {
  it('muestra el título, el formulario y un acordeón por edificio', () => {
    render(<ControlView />);
    expect(screen.getByRole('heading', { name: 'Panel de Control de Entradas y Salidas' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre Completo')).toBeInTheDocument();
    for (const id of ['ED001', 'ED002', 'ED003', 'ED004']) {
      expect(boton(id)).toBeInTheDocument();
    }
  });

  it('abre el primer edificio por defecto', () => {
    render(<ControlView />);
    expect(boton('ED001')).toHaveAttribute('aria-expanded', 'true');
    expect(boton('ED002')).toHaveAttribute('aria-expanded', 'false');
  });

  it('muestra los totales de personas dentro y registradas', () => {
    render(<ControlView />);
    expect(within(tarjeta('DENTRO')).getByText('5')).toBeInTheDocument();
    expect(within(tarjeta('PERSONAS')).getByText('9')).toBeInTheDocument();
  });

  it('no muestra mensajes al inicio', () => {
    render(<ControlView />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('ControlView - acordeón', () => {
  it('abre otro edificio y cierra el anterior', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(boton('ED003'));
    expect(boton('ED003')).toHaveAttribute('aria-expanded', 'true');
    expect(boton('ED001')).toHaveAttribute('aria-expanded', 'false');
  });

  it('cierra el edificio abierto al hacerle clic otra vez', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(boton('ED001'));
    expect(boton('ED001')).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('ControlView - registrar movimientos', () => {
  it('registra una entrada nueva, abre ese edificio y avisa al usuario', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    expect(within(boton('ED002')).getByText('1 dentro')).toBeInTheDocument();

    await registrar(user, { nombre: 'Laura Rojas', rut: '987654321', edificio: 'ED002' });

    const alerta = screen.getByRole('alert');
    expect(alerta).toHaveTextContent('Laura Rojas: entrada registrada.');
    expect(alerta).toHaveClass('alert-success');
    expect(boton('ED002')).toHaveAttribute('aria-expanded', 'true');
    expect(boton('ED001')).toHaveAttribute('aria-expanded', 'false');

    const fila = screen.getByText('Laura Rojas').closest('tr');
    expect(within(fila).getByText('987654321')).toBeInTheDocument();
    expect(within(fila).getByText('Dentro')).toBeInTheDocument();
    expect(within(fila).getByText('No')).toBeInTheDocument(); // no es visitante
    expect(within(fila).getByText(/^\d{2}:\d{2}$/)).toBeInTheDocument(); // hora HH:MM
    expect(within(boton('ED002')).getByText('2 dentro')).toBeInTheDocument();
  });

  it('actualiza los totales del encabezado', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await registrar(user, { nombre: 'Laura Rojas', rut: '987654321', edificio: 'ED002' });

    expect(within(tarjeta('DENTRO')).getByText('6')).toBeInTheDocument();
    expect(within(tarjeta('PERSONAS')).getByText('10')).toBeInTheDocument();
  });

  it('una salida de alguien ya registrado cambia su estado a "Fuera"', async () => {
    const user = userEvent.setup();
    render(<ControlView />);

    // Juan Pérez (ED001) parte "Dentro"
    await registrar(user, { nombre: 'Juan Pérez', rut: '223162485', edificio: 'ED001', accion: 'Salida' });

    expect(screen.getByRole('alert')).toHaveTextContent('Juan Pérez: salida registrada.');
    const fila = screen.getByText('Juan Pérez').closest('tr');
    expect(within(fila).getByText('Fuera')).toBeInTheDocument();
    expect(within(boton('ED001')).getByText('1 dentro')).toBeInTheDocument();
  });

  it('no duplica a la persona cuando se registra el mismo RUT otra vez', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await registrar(user, { nombre: 'Juan Pérez', rut: '223162485', edificio: 'ED001', accion: 'Salida' });
    expect(screen.getAllByText('223162485')).toHaveLength(1);
    expect(within(tarjeta('PERSONAS')).getByText('9')).toBeInTheDocument();
  });

  it('marca como visitante a quien se registra con el interruptor activado', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await registrar(user, { nombre: 'Visita Uno', rut: '111111111', edificio: 'ED003', visitante: true });

    expect(screen.getByRole('alert')).toHaveTextContent('Visita Uno: entrada registrada.');
    const fila = screen.getByText('Visita Uno').closest('tr');
    expect(within(fila).getByText('Sí')).toBeInTheDocument();
  });

  it('una salida de visitante también queda marcada como visitante', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await registrar(user, { nombre: 'Visita Dos', rut: '222222222', edificio: 'ED004', accion: 'Salida', visitante: true });

    const fila = screen.getByText('Visita Dos').closest('tr');
    expect(within(fila).getByText('Fuera')).toBeInTheDocument();
    expect(within(fila).getByText('Sí')).toBeInTheDocument();
  });

  it('no registra nada si el formulario tiene errores', async () => {
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(screen.getByRole('button', { name: 'Registrar Movimiento' }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(within(tarjeta('PERSONAS')).getByText('9')).toBeInTheDocument();
  });
});
