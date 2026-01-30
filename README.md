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

