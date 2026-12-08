# Documento de Cobertura de Testing — Acceso Seguro (Frontend)

**Proyecto:** Proyecto de Control de Asistencia - Acceso Seguro (Frontend)  
**Integrantes:** Jose Corredor, Antonella Gonzalez, Alexander Valdes  
**Fecha de generación:** 2026-12-08  
**Herramientas de prueba:** Vitest `5.0.5`, React Testing Library `16.3.3`, `@testing-library/user-event` `14.6.8`, `@testing-library/jest-dom` `7.0.1`, `jsdom` `30.1.3`, `@vitest/coverage-v8` `5.0.5`  
**Comando ejecutado:** `npx vitest run --coverage`

---

## 1. Resumen Ejecutivo

| Métrica | Resultado |
| --- | --- |
| **Suites de prueba ejecutadas** | 17 / 17 aprobadas (**100%**) |
| **Casos de prueba ejecutados** | 159 / 159 aprobados (**100%**) |
| **Advertencias o errores en consola** | 0 |
| **Cobertura de sentencias (Statements)** | **97.90%** |
| **Cobertura de ramas (Branches)** | **93.40%** |
| **Cobertura de funciones (Functions)** | **97.50%** |
| **Cobertura de líneas (Lines)** | **99.60%** |

---

## 2. Cobertura Detallada por Módulo y Archivo (V8)

| Carpeta / Archivo | % Stmts | % Branch | % Funcs | % Lines | Líneas / Ramas sin cubrir |
| --- | ---: | ---: | ---: | ---: | --- |
| **Total global** | **97.90** | **93.40** | **97.50** | **99.60** | — |
| `src/App.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/Footer.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/FormInput.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/Header.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/ProtectedRoute.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/edificio/FormularioMovimiento.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/edificio/PanelEdificios.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/components/edificio/TablaPersonas.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/pages/InicioView.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/pages/RecuperacionView.jsx` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/pages/ControlView.jsx` | 94.11 | 62.50 | 80.00 | 96.77 | L106 (`onToggle` del acordeón y fallbacks defensivos) |
| `src/pages/LoginView.jsx` | 94.87 | 92.30 | 100.00 | 100.00 | L18–23 (limpiar alerta al escribir / guarda doble envío) |
| `src/pages/RegistroView.jsx` | 94.87 | 90.90 | 100.00 | 100.00 | L18–23 (limpiar alerta al escribir / guarda doble envío) |
| `src/services/api.js` | 100.00 | 95.65 | 100.00 | 100.00 | L3 (fallback `VITE_API_URL ?? 'http://localhost:8080'`) |
| `src/services/authService.js` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/services/edificioService.js` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/services/movimientoService.js` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/services/personaService.js` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/services/session.js` | 100.00 | 100.00 | 100.00 | 100.00 | — |
| `src/utils/validators.js` | 100.00 | 92.85 | 100.00 | 100.00 | L29, L37 (ramas defensivas no-string en `validarMovimiento`) |

> **Nota:** Los archivos estáticos (`src/styles/*.css` y `src/assets/*`) figuran en el reporte bruto de V8 con `0%` porque no contienen código JavaScript ejecutable.

---

## 3. Inventario de Suites y Casos de Prueba (17 archivos · 159 tests)

### 3.1 Enrutamiento y estructura general
| Archivo de Test | Tests | Escenarios cubiertos |
| --- | ---: | --- |
| `src/App.test.jsx` | 12 | Presencia de `Header` y `Footer`; rutas públicas (`/`, `/login`, `/registro`, `/recuperar`); redirección de rutas desconocidas a `/`; protección de `/control` (sin sesión → `/login`, `Empleado` → `/`, `Guardia` y `Administrador` acceden); navegación mediante menú principal y persistencia de sesión entre pantallas. |
| `src/components/components.test/ProtectedRoute.test.jsx` | 6 | Control de acceso con `roles` (sin sesión, `Administrador`, `Guardia`, `Empleado`) y sin restricción de roles (solo requiere sesión activa). |

### 3.2 Componentes comunes y de edificio
| Archivo de Test | Tests | Escenarios cubiertos |
| --- | ---: | --- |
| `src/components/components.test/Header.test.jsx` | 12 | Marca y enlace al inicio; 4 enlaces por defecto (`Inicio`, `Control Entradas-Salidas`, `Ingresar`, `Registrarse`); enlaces personalizados; carga de logo importado; estado activo (`active` / `aria-current`); apertura, cierre y atributos ARIA (`aria-expanded`, `aria-controls`) del menú móvil. |
| `src/components/components.test/Footer.test.jsx` | 4 | Rol `contentinfo`, título y descripción del sistema, teléfono y dirección de contacto, año dinámico del copyright. |
| `src/components/components.test/FormInput.test.jsx` | 8 | Asociación `<label>`/`<input>`, tipo por defecto y personalizado, valor/placeholder, evento `onChange`, estado válido/inválido (`is-invalid`, `aria-invalid`, `.invalid-feedback`), `hint` con `aria-describedby` y atributo `required`. |
| `src/components/edificio/edificio.test/FormularioMovimiento.test.jsx` | 12 | Renderizado de campos y opciones de edificio; estado inicial (`Entrada`, visitante desmarcado); validación de campos vacíos y RUT inválido; limpieza de error al escribir; normalización de RUT; registro de `Entrada`, `Salida`, `EntradaVisitante` y `SalidaVisitante`; limpieza de nombre/RUT conservando el edificio seleccionado. |
| `src/components/edificio/edificio.test/PanelEdificios.test.jsx` | 7 | Encabezados por edificio, conteo exclusivo de personas `Dentro`, estado expandido (`aria-expanded`, clase `show`), callback `onToggle`, lista vacía y propagación de `onEliminar(idEdificio, rut)`. |
| `src/components/edificio/edificio.test/TablaPersonas.test.jsx` | 7 | Encabezados de tabla, filas por persona, clases de estado (`badge-status-dentro` / `badge-status-fuera`), indicador de visitante (`Sí`/`No`), estado vacío, ocultamiento de columna `Acciones` sin `onEliminar` y disparo de `onEliminar(rut)`. |

### 3.3 Vistas (Páginas)
| Archivo de Test | Tests | Escenarios cubiertos |
| --- | ---: | --- |
| `src/pages/pages.test/InicioView.test.jsx` | 7 | Título y estado operativo; reloj en formato `HH:MM:SS` con timers falsos; actualización cada segundo; relleno con ceros; transición `23:59:59` → `00:00:00`; limpieza del intervalo al desmontar; enlaces a `/control`, `/registro` (`Registrar Cuenta`) y `/login`. |
| `src/pages/pages.test/LoginView.test.jsx` | 8 | Validación de campos vacíos, dominio de correo inválido y RUT inválido sin llamar al servicio; enlace a `/recuperar`; normalización de RUT antes de llamar a `authService.login`; despliegue de error del servidor; redirección tras 1,5 s según rol (`Administrador`/`Guardia` → `/control`, `Empleado` → `/`). |
| `src/pages/pages.test/RegistroView.test.jsx` | 10 | Campos del formulario y enlace `¿Ya tienes cuenta?`; validación de campos vacíos, nombre menor a 2 caracteres, correo no permitido, clave fuera de rango y RUT con letras; limpieza individual de error al escribir; envío de datos normalizados a `authService.registrar`, alerta de éxito y redirección a `/login` tras 1,5 s; manejo de error del servidor y reactivación del botón. |
| `src/pages/pages.test/RecuperacionView.test.jsx` | 8 | Estructura del formulario y enlace de retorno; rechazo de correo vacío y dominio no permitido; aceptación de `@duoc.cl`, `@profesor.duoc.cl` y `@gmail.com`; limpieza mutua entre mensaje de error y mensaje de éxito en intentos consecutivos. |
| `src/pages/pages.test/ControlView.test.jsx` | 8 | Carga inicial de edificios y personas; manejo de error en carga inicial; restricción de botón `Eliminar` para `Guardia`; eliminación confirmada y cancelada para `Administrador`; manejo de error al eliminar; registro de movimiento con recarga de datos y manejo de error al registrar. |

### 3.4 Utilidades y Capa de Servicios
| Archivo de Test | Tests | Escenarios cubiertos |
| --- | ---: | --- |
| `src/utils/validators.test.js` | 23 | `normalizarRut`, `validarMovimiento` (campos vacíos, espacios, nombre < 2 caracteres, RUT de 8 o 9 caracteres y formatos inválidos), `esEntrada`, `validarRut`, `validarCorreo` y `validarClave`. |
| `src/services/services.test/session.test.js` | 9 | Estado vacío, guardado de token y mapeo de roles backend→frontend (`ADMINISTRADOR`, `JEFE_OPERACIONES`, `SUPERVISOR`, `GUARDIA`, `EMPLEADO` y rol desconocido), `logout` y tolerancia a JSON corrupto en `sessionStorage`. |
| `src/services/services.test/api.test.js` | 8 | Peticiones `GET` y `POST` con/sin token y `body`; respuesta `204 No Content`; error de red; error `403`; mensajes de error del servidor (`message`, `error` y fallback HTTP); `401` sin token (propaga error) y `401` con token (cierra sesión, redirige a `/login` y devuelve `null`). |
| `src/services/services.test/services.test.js` | 10 | `authService` (`login`, `registrar`), `edificioService` (`listarEdificios`), `movimientoService` (`registrarMovimiento` con traducción `ADENTRO`/`AFUERA` y bandera `visitante`) y `personaService` (`obtenerDatos`, `obtenerPersonasEdificio`, `eliminarPersona`). |

---

## 4. Hallazgos Corregidos Durante la Revisión

Durante la auditoría previa a este reporte se detectaron y resolvieron los siguientes problemas:

1. **Referencias obsoletas a `src/data/mockData` (3 suites bloqueadas):** `App.test.jsx`, `ProtectedRoute.test.jsx` y `RegistroView.test.jsx` fallaban al cargar tras la migración a `src/services/`. Se migraron al uso de `session.js` y mocks de servicios.
2. **Desalineación de textos y reglas de validación (4 suites con fallos):**
   - `Header.test.jsx` esperaba `Iniciar Sesión` / `Crear Cuenta` en lugar de `Ingresar` / `Registrarse`.
   - `InicioView.test.jsx` esperaba `Crear Cuentas` en lugar de `Registrar Cuenta`.
   - `validators.test.js` y `FormularioMovimiento.test.jsx` validaban el antiguo requisito estricto de 9 caracteres para el RUT en lugar de la regla actual de 8 o 9 caracteres.
3. **Brechas de cobertura cubiertas:** Se añadieron pruebas para `src/services/` (antes `0%`), eliminación en `TablaPersonas`/`PanelEdificios`, registro y manejo de errores en `ControlView`, accesibilidad en `FormInput` y casos borde de `validators.js`.

---

## 5. Recomendaciones Futuras

- **Configurar exclusiones en `vite.config.js`:** Agregar `coverage: { include: ['src/**/*.{js,jsx}'], exclude: ['src/main.jsx', 'src/setupTests.js', '**/*.test.*'] }` para que el reporte excluya archivos CSS y multimedia.
- **Pruebas de ramas menores pendientes:** Cubrir el clic de colapsar/expandir edificios directamente en `ControlView.test.jsx` (línea 106) y la prevención de doble envío (`enviando === true`) en `LoginView.jsx` y `RegistroView.jsx`.
- **Integración continua (CI):** Ejecutar `npx vitest run --coverage` automáticamente en cada Pull Request para evitar regresiones cuando cambien textos, rutas o contratos del API Gateway.
