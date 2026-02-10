---
name: react-component
description: >
  Usa este skill cuando necesites crear un nuevo componente React con TypeScript.
  Se activa con frases como "crea un componente", "nuevo componente", "añade un
  formulario", "implementa la pantalla de". No usar para modificar componentes
  existentes.
---

# Skill: React Component

## Misión
Crear componentes React con TypeScript que sigan exactamente las convenciones
del proyecto, reutilizando las piezas existentes en `components/ui/` y
conectando con los hooks y servicios ya establecidos.

## Antes de escribir una sola línea

1. Revisar si existe algún componente reutilizable en `src/components/ui/`
2. Identificar si el componente necesita datos de sesión → usar `useAuth`
3. Identificar si necesita llamadas HTTP → usar el servicio correspondiente en `services/`
4. Localizar el esquema Zod relevante en `src/utils/validators.ts` o crearlo

## Estructura obligatoria del componente

```tsx
---
// 1. Dependencias externas
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// 2. Hooks internos
import { useAuth } from '@/hooks/useAuth';

// 3. Componentes UI
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

// 4. Tipos
import { LoginCredentials } from '@/types/auth.types';

// 5. Validadores
import { loginSchema } from '@/utils/validators';
---

// Interface de props: siempre con `interface`, nunca con `type`
interface NombreComponenteProps {
  onSuccess: () => void;
}

// Arrow function, nombre en PascalCase
const NombreComponente = ({ onSuccess }: NombreComponenteProps) => {
  // lógica aquí
  return (...)
}

export default NombreComponente;
```

## Reglas que nunca se rompen

- ❌ Nunca usar `<input>` nativo → siempre `Input` de `components/ui/`
- ❌ Nunca usar `<button>` nativo → siempre `Button` de `components/ui/`
- ❌ Nunca gestionar formularios con `useState` → siempre React Hook Form
- ❌ Nunca definir esquemas Zod dentro del componente → van en `utils/validators.ts`
- ❌ Nunca llamar a `services/` directamente desde el componente → usar el hook
- ❌ Nunca usar rutas relativas (`../../`) → usar alias `@/`
- ❌ Nunca usar `any` → usar el tipo correcto o `unknown`

## Manejo de errores en el componente

Los errores de la API se muestran a través del prop `error` de `Input.tsx`,
nunca con un `<p>` o `<div>` custom:

```tsx
<Input
  label="Email"
  error={errors.email?.message}
  {...register('email')}
/>
```

## Al terminar el componente

Crear siempre el archivo de test junto al componente:
`NombreComponente.test.tsx` siguiendo el skill `jest-testing`.
