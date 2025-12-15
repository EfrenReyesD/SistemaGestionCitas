# Sistema de Gestión de Citas Médicas – Frontend

Este repositorio contiene el desarrollo del **frontend estático** del proyecto *Sistema de Gestión de Citas Médicas*, realizado como parte de la asignatura **Desarrollo Web** de la Maestría en Ingeniería y Desarrollo de Software.

El sistema está orientado a consultorios médicos pequeños con un solo doctor y personal de apoyo. En esta primera iteración se trabajó únicamente la **estructura visual y de navegación**, sin lógica de negocio ni conexión con backend.

---

## Tecnologías utilizadas

- Angular (componentes standalone)
- HTML5
- CSS3
- Metodología BEM (Block, Element, Modifier)
- Visual Studio Code

---

## Alcance de la primera iteración

En esta iteración se desarrollaron únicamente las **pantallas estáticas** del sistema, enfocadas en la presentación visual, la organización del contenido y la experiencia de usuario.

No se incluye lógica de negocio, validaciones ni persistencia de datos.

### Pantallas desarrolladas

- Login
- Dashboard / Agenda del día
- Listado de citas
- Registro de paciente

---

## Estructura del proyecto

```text
src/
  app/
    ui/
      layouts/
        auth-layout/
        main-layout/
      pages/
        login/
        dashboard/
        appointments-list/
        patient-form/
  styles.css
```

La estructura separa **layouts** y **páginas**, facilitando el mantenimiento y la escalabilidad del sistema en futuras iteraciones.

---

## Ejecución del proyecto

Para ejecutar el proyecto de manera local, siga los siguientes pasos:

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/EfrenReyesD/SistemaGestionCitas.git
   ```

2. Acceder al directorio del proyecto:
   ```bash
   cd citas-medicas
   ```

3. Instalar las dependencias:
   ```bash
   npm install
   ```

4. Ejecutar el servidor de desarrollo:
   ```bash
   ng serve -o
   ```

El proyecto se abrirá automáticamente en el navegador en la siguiente dirección:

```
http://localhost:4200
```

---

## Capturas de pantalla

A continuación se presentan las capturas correspondientes a cada una de las pantallas desarrolladas en esta primera iteración.

### Login
![Login](./src/screenshots/login.PNG)

---

### Dashboard / Agenda del día
![Dashboard](./src/screenshots/dashboard.png)

---

### Listado de citas
![Listado de citas](./src/screenshots/citas.png)

---

### Registro de paciente
![Registro de paciente](./src/screenshots/paciente.png)

---

## Notas finales

Este repositorio corresponde únicamente al **frontend estático** del sistema.  
En futuras iteraciones se integrará la lógica de negocio y los servicios backend desarrollados en .NET, conforme a lo definido en las materias de Análisis y Diseño de Sistemas e Interfaces.
