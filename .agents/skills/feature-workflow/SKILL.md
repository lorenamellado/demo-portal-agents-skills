---
name: feature-workflow
description: >
  Usa este skill cuando necesites implementar una feature completa de principio
  a fin. Se activa con frases como "implementa la feature de", "crea la
  funcionalidad completa de", "desarrolla end-to-end", "añade el flujo completo
  de". Orquesta los skills react-component y jest-testing en el orden correcto.
---

# Skill: Feature Workflow

## Misión
Implementar una nueva feature siguiendo el orden correcto de capas, desde los
tipos hasta el componente final, garantizando que cada pieza encaje con las
existentes antes de crear la siguiente.

## Los 7 pasos en orden estricto

### Paso 1 — Tipos
Archivo: `src/types/[dominio].types.ts`

Definir o actualizar las interfaces necesarias. Revisar primero si ya existen
tipos relacionados que extender.

```ts
// Ejemplo para feature de perfil
export interface UserProfile {
  id: string;
  displayName: string;
  avatarUrl?: string;
}

export interface UpdateProfilePayload {
  displayName: string;
}
```

### Paso 2 — Validación
Archivo: `src/utils/validators.ts`

Añadir el esquema Zod correspondiente. Nunca crear el esquema en otro sitio.

```ts
export const updateProfileSchema = z.object({
  displayName: z.string().min(2, 'Mínimo 2 caracteres').max(50)
});

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
```

### Paso 3 — Servicio
Archivo: `src/services/[dominio]Service.ts`

Implementar la llamada HTTP con Axios. Try/catch obligatorio, errores tipados.

```ts
export const updateProfile = async (
  payload: UpdateProfilePayload
): Promise<UserProfile> => {
  try {
    const response = await axios.put('/api/profile', payload);
    return response.data;
  } catch (error) {
    throw error as ApiError;
  }
};
```

### Paso 4 — Hook
Archivo: `src/hooks/use[Dominio].ts`

Exponer la lógica del servicio con estado de carga y error manejados.
El componente nunca debe importar el servicio directamente.

```ts
export const useProfile = () => {
  const [isLoading, setIsLoading] = useState(false);

  const update = async (payload: UpdateProfilePayload) => {
    setIsLoading(true);
    try {
      return await updateProfile(payload);
    } finally {
      setIsLoading(false);
    }
  };

  return { update, isLoading };
};
```

### Paso 5 — Componente
Activar el skill `react-component` para crear el componente siguiendo
sus reglas. El componente importa el hook del paso 4, nunca el servicio.

### Paso 6 — Test
Activar el skill `jest-testing` para crear el archivo de test junto al
componente cubriendo los 6 casos obligatorios.

### Paso 7 — Página y Router (solo si es una ruta nueva)
Archivo: `src/pages/[Nombre]Page.tsx`

```tsx
const ProfilePage = () => {
  return (
    <AppLayout>
      <UpdateProfileForm onSuccess={() => navigate('/')} />
    </AppLayout>
  );
};
```

Registrar la nueva ruta en el router principal.

## Checklist de entrega

Antes de considerar la feature completa, verificar:

- [ ] Los tipos están en `types/` y son importados, no redefinidos
- [ ] El esquema Zod está en `utils/validators.ts`
- [ ] El servicio usa Axios y tiene try/catch tipado
- [ ] El hook abstrae el servicio y maneja `isLoading`
- [ ] El componente usa piezas de `components/ui/`
- [ ] El test cubre los 6 casos obligatorios
- [ ] Todos los imports usan el alias `@/`
- [ ] No hay ningún `any` en el código generado
- [ ] `npm test` pasa sin errores
