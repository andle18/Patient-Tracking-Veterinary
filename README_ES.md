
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
