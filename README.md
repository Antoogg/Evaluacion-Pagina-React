# Proyecto de Control de Asistencia - Acceso Seguro (Frontend)

Aplicación web desarrollada en **React + Vite** para el control de acceso y asistencia de empleados y visitantes por edificio.

## Integrantes

- [Jose Corredor](https://github.com/MementoMoriReload)
- [Antonella Gonzalez](https://github.com/Antoogg)
- [Alexander Valdes](https://github.com/alexanderRaulvaldes)

---

## Información General

- [Repositorio Backend](https://github.com/MementoMoriReload/Backend_EvaluacionReact)

### Arquitectura
`Frontend React (Puerto 5173)` → `API Gateway (Puerto 8080)` → `auth-service (Puerto 8081)` y `edificio (Puerto 8082)` → `Base de Datos MySQL (Acceso_db)`

---

## Instalación y Configuración

###  Instalación local
Cada servicio se ejecuta en su propia terminal:

1. **Clonar los repositorios:**
   ```bash
   git clone https://github.com/MementoMoriReload/Backend_EvaluacionReact.git
   git clone https://github.com/Antoogg/Evaluacion-Pagina-React.git
   ```

2. **Iniciar Base de Datos:**
   Inicia **MySQL** (. La base `Acceso_db` se crea automáticamente.

3. **Levantar los microservicios Backend:**
   - En la carpeta `auth-service` (Puerto `8081`):
     ```powershell
     mvn spring-boot:run
     ```
   - En la carpeta `edificio` (Puerto `8082`):
     ```powershell
     mvn spring-boot:run
     ```
    - En la carpeta `persona` (Puerto `8083`):
     ```powershell
     mvn spring-boot:run
     ```
    - En la carpeta `acceso-service` (Puerto `8084`):
     ```powershell
     mvn spring-boot:run
     ```
   - En la carpeta `api-gateway` (Puerto `8080`):
     ```powershell
     mvn spring-boot:run
     ```

4. **Levantar el Frontend (Puerto `5173`):**
   Entra a la carpeta del frontend y ejecuta:
   ```bash
   npm install
   npm run dev
   ```

5. Abre `http://localhost:5173` en el navegador.

---

## Comenzando

### Navegación por el software
- El encabezado y el pie de página están presentes en todas las pantallas.
- Las tarjetas de la pantalla de inicio llevan a **Control**, **Registro** y **Login**.
- Cada formulario incluye enlaces rápidos para moverse entre pantallas:
  - **¿Ya tienes cuenta?**
  - **¿Olvidaste tu contraseña?**
- **Rutas del sistema:** `/inicio`, `/login`, `/registro`, `/recuperar` y `/control` (ruta protegida).

### Crear una cuenta / Iniciar Sesión

- **Crear una cuenta:** Desde la pantalla de inicio presiona **"Registrarse"** (o ingresa a `/registro`) y completa el formulario:
  - **RUT:** sin puntos ni guion (ejemplo: `123456789`).
  - **Nombre completo.**
  - **Correo electrónico:** debe terminar en `@duoc.cl`, `@profesor.duoc.cl` o `@gmail.com`.
  - **Contraseña:** entre 4 y 10 caracteres.
  - Presiona **"Registrarse"**. Si todo es correcto aparece el mensaje **`Cuenta creada con éxito`** y el sistema redirige al inicio de sesión (las cuentas nuevas se crean con el rol **Empleado**). Si el RUT o el correo ya existen, se mostrará un mensaje de error.

- **Iniciar sesión:** Desde la pantalla de inicio presiona **"Ingresar"**, ingresa tu **RUT o Correo** y **Contraseña**, y presiona **"Ingresar"**:
  - **Administradores** y **Guardias** son redirigidos al panel de control (`/control`).
  - **Empleados** son redirigidos a la pantalla de inicio (`/inicio`).
  - Si las credenciales son incorrectas, aparece *"RUT/Usuario o contraseña incorrectos."*

- **Recuperar contraseña:** En el inicio de sesión presiona *¿Olvidaste tu contraseña? Recupérala*, escribe tu correo y presiona **"Enviar Instrucciones"**. Si el correo es válido, muestra **`Se han enviado las instrucciones a tu correo.`** *( la función es simulada; aún no envía correos reales)*.

---

## Uso del Software

### Panel de control de entradas y salidas (Administrador y Guardia)
- Muestra el estado actual de accesos por edificio con dos indicadores superiores:
  - **DENTRO:** cantidad de personas que se encuentran dentro.
  - **PERSONAS:** total de personas registradas.
- **Registrar un movimiento:**
  1. Ingresa el nombre y el RUT de la persona en el formulario.
  2. Selecciona el edificio y el tipo de movimiento (**Entrada** o **Salida**, **Empleado** o **Visitante**) y confirma.
  3. Aparecerá una notificación verde de confirmación (ej. *"Juan Pérez: entrada registrada."*) o roja en caso de error.
- **Eliminar:**
  
  Dentro de la fila de la persona a eliminar, oprimir el boton **ELIMINAR** ubicada en la columna ACCIONES

### Ver la ocupación por edificio
- Haz clic sobre un edificio para desplegar o contraer su tabla de ocupantes.
- El edificio donde se registró el último movimiento se abre automáticamente.

### Acceso según el rol
- **Administrador y Guardia:** acceso completo a `/control` (solo el **Administrador** puede eliminar registros de personas en un edificio).
- Si los **demás roles**  intentan acceder a `/control`, el sistema lo redirige a `/inicio`.
- **Sin sesión iniciada:** el sistema redirige a `/login`.

---

![Logo Duoc UC](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Logo_DuocUC.svg/1280px-Logo_DuocUC.svg.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail)
