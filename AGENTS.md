# Portal Interno de Gestión — Contexto del Proyecto

## Stack tecnológico

- **Framework**: React 18 + TypeScript (strict mode)
- **Bundler**: Vite
- **Routing**: React Router v6
- **Formularios**: React Hook Form
- **Validación**: Zod (siempre en utils/validators.ts, nunca inline)
- **HTTP**: Axios (siempre a través de services/, nunca fetch directo)
- **Tests**: Jest + React Testing Library
- **Estilos**: CSS Modules (archivos .module.css junto al componente)

---

## Estructura de carpetas

```
src/
├── components/
│   ├── ui/          ← Componentes base reutilizables (Button, Input...)
│   └── layout/      ← Estructuras de página (AppLayout...)
├── hooks/           ← Custom hooks (useAuth, useForm...)
├── services/        ← Llamadas a API (authService, userService...)
├── types/           ← Interfaces y tipos TypeScript
├── utils/           ← Validadores Zod y funciones auxiliares
└── pages/           ← Páginas completas que componen componentes
```

**Regla clave**: antes de crear un componente nuevo, revisar si existe 
algo reutilizable en `components/ui/`. Siempre reutilizar `Button.tsx` 
e `Input.tsx` en lugar de crear elementos nativos directamente.

---

## Convenciones de código

### Componentes
- Siempre componentes funcionales con arrow functions
- Props tipadas con `interface`, nunca con `type` para componentes
- Nombre del archivo = nombre del componente (PascalCase)
- Un componente por archivo

```tsx
// ✅ Correcto
interface LoginFormProps {
  onSuccess: () => void;
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  return (...)
}

export default LoginForm;

// ❌ Incorrecto
export default function loginForm(props: any) { ... }
```

### Formularios
- Siempre React Hook Form + Zod mediante `zodResolver`
- El esquema Zod va en `utils/validators.ts`, no dentro del componente
- Usar el componente `Input.tsx` de `ui/` para todos los campos

```tsx
// ✅ Correcto
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/utils/validators';
import Input from '@/components/ui/Input';

// ❌ Incorrecto
// Validación manual con useState
// Elementos <input> nativos sin pasar por Input.tsx
// Esquema Zod definido dentro del componente
```

### Autenticación
- Toda la lógica de sesión pasa por el hook `useAuth` en `hooks/useAuth.ts`
- Las llamadas HTTP de auth van a través de `services/authService.ts`
- Los tipos están en `types/auth.types.ts`: User, LoginCredentials, AuthResponse

```tsx
// ✅ Correcto
import { useAuth } from '@/hooks/useAuth';
const { login, isLoading } = useAuth();

// ❌ Incorrecto
// Llamar a authService directamente desde un componente
// Gestionar el token con useState local
```

### Manejo de errores
- Try/catch en todos los servicios, nunca en los componentes
- Los errores se tipan con `AuthError` de `types/auth.types.ts`
- Mostrar errores al usuario mediante el prop `error` de `Input.tsx`

```tsx
// ✅ Correcto — en el servicio
try {
  const response = await axios.post('/api/auth/login', credentials);
  return response.data;
} catch (error) {
  throw error as AuthError;
}

// ✅ Correcto — en el componente
<Input error={errors.email?.message} />
```

### Imports
- Usar siempre el alias `@/` en lugar de rutas relativas
- Orden: dependencias externas → hooks → servicios → componentes → tipos

```tsx
// ✅ Correcto
import { useForm } from 'react-hook-form';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import { LoginCredentials } from '@/types/auth.types';
```

---

## Convenciones de tests

- Framework: Jest + React Testing Library
- Archivo de test junto al componente: `LoginForm.test.tsx`
- Cobertura mínima: 80%

### Estructura obligatoria de un test

```tsx
describe('LoginForm', () => {
  it('renderiza los campos de email y password', () => { ... });
  it('muestra error si el email no es válido', () => { ... });
  it('muestra error si el password tiene menos de 8 caracteres', () => { ... });
  it('llama a login con las credenciales correctas', async () => { ... });
  it('deshabilita el botón mientras se procesa el login', async () => { ... });
  it('muestra el error de la API si el login falla', async () => { ... });
});
```

### Selectores: prioridad de uso
1. `getByRole` (preferido, accesibilidad)
2. `getByLabelText`
3. `getByPlaceholderText`
4. `getByTestId` (último recurso)

### Mocks
- Mockear siempre `useAuth`, nunca `authService` directamente desde el test de componente
- Los mocks de módulos van al principio del archivo de test

```tsx
// ✅ Correcto
jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ login: mockLogin, isLoading: false })
}));
```

---

## Antipatrones — qué NO hacer

- ❌ No uses `any` en TypeScript, usa `unknown` si el tipo es incierto
- ❌ No hagas llamadas HTTP con `fetch`, usa siempre Axios vía services/
- ❌ No gestiones el estado de formularios con `useState`, usa React Hook Form
- ❌ No definas esquemas Zod dentro de los componentes
- ❌ No crees inputs nativos `<input>`, usa siempre `Input.tsx` de ui/
- ❌ No importes con rutas relativas (`../../`), usa el alias `@/`
- ❌ No mockees `authService` directamente en tests de componentes

---

## Workflow: crear una nueva feature de autenticación

1. Definir o actualizar tipos en `types/auth.types.ts`
2. Añadir o actualizar el esquema Zod en `utils/validators.ts`
3. Implementar la llamada HTTP en `services/authService.ts`
4. Exponer la lógica a través de `hooks/useAuth.ts`
5. Crear el componente en `components/` usando piezas de `ui/`
6. Crear el test junto al componente cubriendo los 6 casos del estándar
7. Si es una página completa, añadirla en `pages/` y registrarla en el router
