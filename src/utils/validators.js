export function normalizarRut(rut) {
  if (typeof rut !== 'string') return '';
  return rut.trim().replace(/[.-]/g, '').toUpperCase();
}

export function validarRut(rut) {
  if (typeof rut !== 'string') return false;
  const rutLimpio = normalizarRut(rut);
  const regexRut = /^\d{7,8}[\dK]$/;

  return regexRut.test(rutLimpio);
}

export function validarCorreo(email) {
  if (typeof email !== 'string') return false;
  const limpio = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio)) return false;
  const dominiosPermitidos = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];
  return dominiosPermitidos.some((dominio) => limpio.endsWith(dominio));
}

export function validarClave(clave) {
  if (typeof clave !== 'string' || clave.trim().length === 0) return false;
  return clave.length >= 4 && clave.length <= 10;
}

export function validarMovimiento({ nombre, rut, idEdificio }) {
  const errores = {};
  const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';

  if (nombreLimpio === '') {
    errores.nombre = 'Tienes que agregar un nombre.';
  } else if (nombreLimpio.length < 2) {
    errores.nombre = 'El nombre debe tener al menos 2 caracteres.';
  }

  const rutLimpio = typeof rut === 'string' ? rut.trim() : '';
  if (rutLimpio === '') {
    errores.rut = 'Tienes que agregar un RUT.';
  } else if (!validarRut(rutLimpio)) {
    errores.rut = 'RUT inválido (8 o 9 caracteres sin puntos ni guion, ej: 123456789).';
  }

  if (!idEdificio) errores.edificio = 'Tienes que escoger un edificio.';

  return errores;
}

export const esEntrada = (tipo) => tipo.startsWith('Entrada');
