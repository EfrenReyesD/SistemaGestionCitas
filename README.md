# Sistema de Gestión de Citas Médicas

Este repositorio contiene el desarrollo del **frontend dinámico** del proyecto *Sistema de Gestión de Citas Médicas*, realizado como parte de la asignatura **Desarrollo Web** de la Maestría en Ingeniería y Desarrollo de Software.

El sistema está orientado a consultorios médicos pequeños con un solo doctor y personal de apoyo. Esta iteración incluye **funcionalidades dinámicas completas** con autenticación, gestión de pacientes y dashboard interactivo.

---

## Funcionalidades Implementadas

### Sistema de Autenticación
- Login/logout funcional con tres roles de usuario
- Protección de rutas con guards
- Manejo de sesiones

### Dashboard Interactivo  
- Estadísticas en tiempo real
- Navegación dinámica según rol
- Información contextual del usuario
- Encabezado fijo (sticky)

### Gestión de Pacientes
- Registro completo con validaciones en tiempo real
- Listado con búsqueda dinámica
- Visualización detallada de información
- Estados de carga profesionales

### Interfaz Moderna
- Material Design Icons
- Diseño responsive (móvil/desktop)
- Estados de loading automáticos
- Navegación fluida

---

## Tecnologías Utilizadas

- **Angular 21** (Framework JavaScript)
- **TypeScript** para tipado estático
- **RxJS** para programación reactiva
- **Material Design Icons** para iconografía
- **CSS Grid/Flexbox** para layouts
- **Inter Font** (Google Fonts)

---

## Arquitectura del Proyecto

```text
src/
  app/
    data/
      models/           # Interfaces TypeScript
      services/         # Servicios para manejo de datos
      guards/           # Protección de rutas
      mock/            # Datos de prueba
    ui/
      layouts/         # Layouts de autenticación y principal
      pages/           # Componentes de páginas
  styles.css           # Estilos globales
```

---

## Instalación y Ejecución

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/EfrenReyesD/SistemaGestionCitas.git
   ```

2. **Acceder al directorio:**
   ```bash
   cd SistemaGestionCitas
   ```

3. **Instalar dependencias:**
   ```bash
   npm install
   ```

4. **Ejecutar servidor de desarrollo:**
   ```bash
   npm start
   ```

5. **Abrir en navegador:**
   ```
   http://localhost:4200
   ```

---


## Estado de Desarrollo

### Completado (85%)
- Autenticación completa
- Dashboard con estadísticas
- Registro de pacientes
- Listado y búsqueda de pacientes
- Navegación responsive
- Estados de carga

### Pendiente (15%)
- Módulo de creación de citas
- Edición de pacientes
- Calendario médico
- Reportes y exportación

---

## Preparación para API

El sistema está arquitectónicamente preparado para integración con APIs reales:

- **Servicios centralizados** en `src/app/data/services/`
- **Modelos de datos** definidos en `src/app/data/models/`
- **Separación de responsabilidades** entre UI y lógica de datos
- **Observables configurados** para llamadas HTTP asíncronas

Los datos mock pueden ser reemplazados por llamadas HTTP sin modificar componentes UI.

---

## Capturas de Pantalla

### Login Profesional
![Login](./src/screenshots/login.PNG)

### Dashboard Dinámico  
![Dashboard](./src/screenshots/dashboard.PNG)

### Gestión de Pacientes
![Pacientes](./src/screenshots/paciente.PNG)

---

## Notas del Desarrollo

- **Datos Mock**: Se utilizan datos simulados con delays para replicar comportamiento de API real
- **Arquitectura Escalable**: Diseño modular preparado para futuras integraciones
- **Material Design**: Iconografía profesional para mejor UX
- **TypeScript**: Tipado estático para mayor confiabilidad del código
