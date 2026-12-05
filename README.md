# Proyecto de Control de Asistencia - Acceso Seguro (Frontend)

## Intregrantes

- [Jose Corredor](https://github.com/MementoMoriReload)
- [Antonella Gonzalez](https://github.com/Antoogg)
- [Alexander Valdes](https://github.com/alexanderRaulvaldes)


## Información General

### Arquitectura
Frontend React (Puerto 5173) → API Gateway (Puerto 8080) → auth-service (Puerto 8081) y edificio (Puerto 8082) → Base de Datos MySQL **Acceso_db**.

## Instalación y Configuración
- Instrucciones de instalación paso a paso
--
  - **Opción A, sistema desplegado en AWS:** abre el navegador e ingresa a http://IP_PUBLICA_EC2. No requiere instalar nada.

  - **Opción B, instalación local** (cada comando se ejecuta en su propia terminal):
    
    - Clona el repositorio: git clone https://github.com/MementoMoriReload/Backend_EvaluacionReact.git

    - Inicia MySQL (en XAMPP, botón Start en la fila MySQL). La base Acceso_db se crea automáticamente.

    - Entra a la carpeta auth-service  (Puerto 8081) y ejecuta:  
     ```http
    .\mvnw.cmd spring-boot:run.
    ```

    - Entra a la carpeta Edificio (Puerto 8082) y ejecuta: 
    ```http
    .\mvnw.cmd spring-boot:run.
    ```


    - Entra a la carpeta api-gateway (Puerto 8081) y ejecuta: 
    ```http
    .\mvnw.cmd spring-boot:run.
      ```

    - En la carpeta del frontend (puerto 5173) ejecuta: `npm install` y luego `npm run dev` .
    
    - Abre http://localhost:5173 en el navegador.



## Comenzando
- Navegación por el software:
-- 
  - El encabezado y el pie de página están presentes en todas las pantallas
  - Las tarjetas de la pantalla de inicio llevan a Control, Registro y Login.
  - Cada formulario trae enlaces para moverse entre pantallas: 
    - <span style="color:#0000EE">¿Ya tienes cuenta? Inicia Sesión</span>
    - <span style="color:#0000EE">¿Ya tienes cuenta? ¿Olvidaste tu contraseña? Recuperala</span>

**Rutas del sistema:** /inicio, /login, /registro, /recuperar y /control (protegida).

- Crear una cuenta / Iniciar Sesión
--
  - **Crear una cuenta:** desde la pantalla de inicio presiona "Crear Cuenta" (o ingresa a /registro) y completa el formulario:
    - **RUT**: ingresa el RUT sin puntos ni guion (ejemplo: 123456789).
    - **Nombre completo.**
    - **Correo electrónico:** debe terminar en **@duoc.cl**, **@profesor.duoc.cl** o **@gmail.com**.
    - **Contraseña:** entre 4 y 10 caracteres.
  
  - Presiona "Registrarse". Si todo es correcto aparece <span style="color:#0a3622">`Cuenta creada con éxito`</span>   y el sistema te lleva al inicio de sesión. 
    - Las cuentas nuevas tienen el rol Empleado. 
    - Si el RUT o el correo ya existen, se mostrará un <span style="color:#c62828">mensaje de error.</span>

  - **Iniciar sesión:** desde la pantalla de inicio presiona  "Iniciar Sesión" y completa el formulario: 
    - **RUT o Correo**
    - **Contraseña** 
  
  - **Recuperar Contraseña:** : en el inicio de sesión presiona <span style="color:#0000EE">¿Olvidaste tu contraseña? Recuperala</span>, escribe tu correo y presiona "Enviar Instrucciones". 
    - Si el correo es válido, el sistema muestra <span style="color:#0a3622">`Se han enviado las instrucciones a tu correo.`</span>  
    
    **(esta función es una simulación y aún no envía correos reales)**.

  - Presiona "Ingresar". Se mostrará un mensaje de bienvenida y el sistema te redirige: 
    - Los Administradores y Guardias van al panel de control 
    - A los Empleados a la pantalla de inicio. 
    - Si los datos son incorrectos aparece "RUT/Usuario o contraseña incorrectos."

## Uso de Software
 - Funciones principales
 --
    - **Panel de control de entradas y salidas** (Administrador y Guardia):
      - Muestra el estado actual de accesos por edificio. En la parte superior
      - Dos indicadores: <span style="color:#155724">**DENTRO**</span>   (personas que están dentro) y **PERSONAS** (total registrado).
      - **Registrar un movimiento:** 
        - En el formulario ingresa el nombre y el RUT de la persona
        - Elige el edificio y el tipo de movimiento (entrada o salida, de empleado o de visitante) y confirma. 
        - Aparece un mensaje <span style="color:#2e7d32">verde</span>, por ejemplo: "Juan Pérez: entrada registrada." 
        - Si ocurre un problema, el mensaje es <span style="color:#c62828">rojo.</span>

      - **Ver la ocupación por edificio:** 
        - Haz clic en un edificio para abrir o cerrar la tabla de un edificio. 
          - El edificio donde registraste el último movimiento se abre automáticamente.

- **Acceso según el rol**
  - Administrador y Guardia: pueden entrar a /control.
  - Empleado: si intenta entrar a /control, el sistema lo devuelve al /inicio
  - Sin sesión iniciada: el sistema redirige al /login.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 

![Logo](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Logo_DuocUC.svg/1280px-Logo_DuocUC.svg.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail)
