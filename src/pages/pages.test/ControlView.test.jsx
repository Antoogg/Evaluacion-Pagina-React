import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ControlView from '../ControlView';
import { listarEdificios } from '../../services/edificioService';
import { obtenerDatos, eliminarPersona } from '../../services/personaService';
import { registrarMovimiento } from '../../services/movimientoService';
import { getSesion } from '../../services/session';

vi.mock('../../services/edificioService');
vi.mock('../../services/personaService');
vi.mock('../../services/movimientoService');
vi.mock('../../services/session');

beforeEach(() => {
  vi.resetAllMocks();
  getSesion.mockReturnValue({ rol: 'Administrador' });
  listarEdificios.mockResolvedValue([{ id: 'ED001', nombre: 'Torre Central' }]);
  obtenerDatos.mockResolvedValue({
    ED001: [{ nombre: 'Juan Pérez', rut: '223162485', estado: 'Dentro', hora: '08:30', visitante: false }],
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ControlView', () => {
  it('carga y muestra las personas', async () => {
    render(<ControlView />);
    expect(await screen.findByText('Juan Pérez')).toBeInTheDocument();
  });

  it('muestra el error si falla la carga', async () => {
    listarEdificios.mockRejectedValue(new Error('Sin conexión'));
    render(<ControlView />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Sin conexión');
  });

  it('un Guardia no puede eliminar', async () => {
    getSesion.mockReturnValue({ rol: 'Guardia' });
    render(<ControlView />);
    await screen.findByText('Juan Pérez');
    expect(screen.queryByRole('button', { name: 'Eliminar' })).not.toBeInTheDocument();
  });

  it('un Administrador elimina tras confirmar', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    eliminarPersona.mockResolvedValue(null);
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(await screen.findByRole('button', { name: 'Eliminar' }));
    expect(eliminarPersona).toHaveBeenCalledWith('ED001', '223162485');
    expect(await screen.findByText('Persona eliminada.')).toBeInTheDocument();
  });

  it('no elimina si el Administrador cancela la confirmación', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(await screen.findByRole('button', { name: 'Eliminar' }));
    expect(eliminarPersona).not.toHaveBeenCalled();
  });

  it('muestra el error si falla al eliminar una persona', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    eliminarPersona.mockRejectedValue(new Error('No se pudo eliminar'));
    const user = userEvent.setup();
    render(<ControlView />);
    await user.click(await screen.findByRole('button', { name: 'Eliminar' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo eliminar');
  });

  it('registra un movimiento y recarga los datos', async () => {
    registrarMovimiento.mockResolvedValue({ mensaje: 'Entrada registrada.' });
    const user = userEvent.setup();
    render(<ControlView />);
    await screen.findByText('Juan Pérez');

    await user.type(screen.getByLabelText('Nombre Completo'), 'Ana Torres');
    await user.type(screen.getByLabelText('RUT'), '17252043K');
    await user.selectOptions(screen.getByLabelText('Edificio'), 'ED001');
    await user.click(screen.getByRole('button', { name: 'Registrar Movimiento' }));

    expect(registrarMovimiento).toHaveBeenCalledWith({
      nombre: 'Ana Torres',
      rut: '17252043K',
      idEdificio: 'ED001',
      tipo: 'Entrada',
    });
    expect(await screen.findByRole('alert')).toHaveTextContent('Entrada registrada.');
    expect(obtenerDatos).toHaveBeenCalledTimes(2);
  });

  it('muestra el error si falla el registro de movimiento', async () => {
    registrarMovimiento.mockRejectedValue(new Error('Error al registrar'));
    const user = userEvent.setup();
    render(<ControlView />);
    await screen.findByText('Juan Pérez');

    await user.type(screen.getByLabelText('Nombre Completo'), 'Ana Torres');
    await user.type(screen.getByLabelText('RUT'), '17252043K');
    await user.selectOptions(screen.getByLabelText('Edificio'), 'ED001');
    await user.click(screen.getByRole('button', { name: 'Registrar Movimiento' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Error al registrar');
  });
});