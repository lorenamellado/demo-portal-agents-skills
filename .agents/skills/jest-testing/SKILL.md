---
name: jest-testing
description: >
  Usa este skill cuando necesites crear o completar tests de componentes React.
  Se activa con frases como "escribe los tests", "genera el test", "añade
  cobertura", "crea el archivo de test", "testea el componente". No usar para
  tests de servicios o hooks (tienen su propio skill).
---

# Skill: Jest Testing

## Misión
Generar tests de componentes React con Jest + React Testing Library que cubran
los casos obligatorios del equipo, priorizando accesibilidad y comportamiento
real del usuario sobre detalles de implementación.

## Los 6 casos obligatorios

Todo test de componente de formulario debe cubrir exactamente estos casos:

```tsx
describe('NombreComponente', () => {
  // 1. Render básico
  it('renderiza todos los campos correctamente', () => { ... });

  // 2. Validación de campos
  it('muestra error si el email no es válido', async () => { ... });
  it('muestra error si el password tiene menos de 8 caracteres', async () => { ... });

  // 3. Happy path
  it('llama a la función correcta con los datos del formulario', async () => { ... });

  // 4. Estado de carga
  it('deshabilita el botón de submit mientras se procesa', async () => { ... });

  // 5. Error de API
  it('muestra el mensaje de error si la llamada a la API falla', async () => { ... });
});
```

## Estructura del archivo de test

```tsx
// 1. Mock del hook ANTES de los imports de componentes
jest.mock('@/hooks/useAuth', () => ({
  useAuth: jest.fn()
}));

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useAuth } from '@/hooks/useAuth';
import NombreComponente from './NombreComponente';

// 2. Tipado del mock
const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

// 3. Datos de prueba reutilizables
const mockLogin = jest.fn();
const defaultProps = { onSuccess: jest.fn() };

// 4. Setup por test
beforeEach(() => {
  jest.clearAllMocks();
  mockUseAuth.mockReturnValue({
    login: mockLogin,
    isLoading: false,
    user: null
  });
});
```

## Prioridad de selectores (de mayor a menor)

```tsx
// ✅ 1. getByRole — SIEMPRE primero (accesibilidad)
screen.getByRole('button', { name: /iniciar sesión/i })
screen.getByRole('textbox', { name: /email/i })

// ✅ 2. getByLabelText — para inputs con label
screen.getByLabelText(/contraseña/i)

// ✅ 3. getByPlaceholderText — si no hay label
screen.getByPlaceholderText(/introduce tu email/i)

// ⚠️ 4. getByTestId — último recurso, añadir data-testid al componente
screen.getByTestId('login-form')
```

## Interacciones con userEvent

```tsx
// Siempre usar userEvent, nunca fireEvent
const user = userEvent.setup();

await user.type(screen.getByLabelText(/email/i), 'test@example.com');
await user.type(screen.getByLabelText(/contraseña/i), 'password123');
await user.click(screen.getByRole('button', { name: /iniciar sesión/i }));
```

## Ejemplo completo: test de error de validación

```tsx
it('muestra error si el email no es válido', async () => {
  const user = userEvent.setup();
  render(<LoginForm {...defaultProps} />);

  await user.type(screen.getByLabelText(/email/i), 'no-es-un-email');
  await user.click(screen.getByRole('button', { name: /iniciar sesión/i }));

  await waitFor(() => {
    expect(screen.getByText(/introduce un email válido/i)).toBeInTheDocument();
  });
  expect(mockLogin).not.toHaveBeenCalled();
});
```

## Reglas que nunca se rompen

- ❌ Nunca mockear `authService` directamente en tests de componentes → mockear `useAuth`
- ❌ Nunca usar `fireEvent` → siempre `userEvent`
- ❌ Nunca usar índices en selectores → `getAllByRole('textbox')[0]` es un antipatrón
- ❌ Nunca hacer `expect` fuera de `waitFor` si la acción es async
- ✅ Cobertura mínima: 80% de líneas y ramas
