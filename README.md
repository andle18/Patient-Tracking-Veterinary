# Patient Tracking (Veterinary) · React + TypeScript + Zustand

## English

### Project overview

Single-page app to register, edit, and remove veterinary patients. The data is stored locally in the browser for a fast, simple demo of form handling and state management with Zustand.

### Features

- Create, edit, and delete patients
- Client-side form validation
- Persistent state using browser storage
- Toast notifications for user feedback
- Responsive layout with Tailwind CSS

### Tech stack

- React 19 + TypeScript
- Zustand (state management)
- React Hook Form (forms & validation)
- React Toastify (notifications)
- Tailwind CSS
- Vite

### Installation & setup

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Open the app at the URL shown in the terminal

### Environment variables

None required.

### Scripts

- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

### Project structure

```
src/
  components/        # UI components
  store/             # Zustand store
  types/             # TypeScript types
  App.tsx            # App layout
  main.tsx           # Entry point
```

### Future improvements

- Persist dates as ISO strings and parse on read
- Add unit tests for store and form behavior
- Add empty/error states with clearer UX
- Extract UI copy to a constants file for easy localization
- Add filtering or search for patients

## Español

### Descripción del proyecto

Aplicación de una sola página para registrar, editar y eliminar pacientes veterinarios. Los datos se guardan localmente en el navegador, ideal para demostrar manejo de formularios y estado con Zustand.

### Funcionalidades

- Crear, editar y eliminar pacientes
- Validaciones de formulario en cliente
- Persistencia local en el navegador
- Notificaciones con toasts
- Diseño responsive con Tailwind CSS

### Stack tecnológico

- React 19 + TypeScript
- Zustand (manejo de estado)
- React Hook Form (formularios y validación)
- React Toastify (notificaciones)
- Tailwind CSS
- Vite

### Instalación y ejecución

1. Instalar dependencias: `npm install`
2. Iniciar el servidor de desarrollo: `npm run dev`
3. Abrir la app en la URL indicada en la terminal

### Variables de entorno

No requiere.

### Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run preview` — previsualizar build
- `npm run lint` — ejecutar ESLint

### Estructura del proyecto

```
src/
  components/        # Componentes UI
  store/             # Store Zustand
  types/             # Tipos TypeScript
  App.tsx            # Layout principal
  main.tsx           # Punto de entrada
```

### Posibles mejoras

- Persistir fechas como strings ISO y parsearlas al leer
- Agregar tests unitarios para store y formularios
- Mejorar estados vacíos y mensajes de error
- Extraer textos UI a un archivo de constantes
- Agregar búsqueda o filtros de pacientes
