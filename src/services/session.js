const KEY = 'sesion';
const ROLES = {
  ADMINISTRADOR: 'Administrador',
  JEFE_OPERACIONES: 'Jefe de Operaciones',
  SUPERVISOR: 'Supervisor',
  GUARDIA: 'Guardia',
  EMPLEADO: 'Empleado',
};

export function guardarSesion({ token, usuario }) {
  sessionStorage.setItem(
    KEY,
    JSON.stringify({
      token,
      usuario: {
        ...usuario,
        rol: ROLES[usuario.rol] ?? usuario.rol,
      },
    })
  );
}

const leer = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
};

export const getSesion = () => leer()?.usuario ?? null;
export const getSession = getSesion;
export const getToken = () => leer()?.token ?? null;
export const logout = () => sessionStorage.removeItem(KEY);