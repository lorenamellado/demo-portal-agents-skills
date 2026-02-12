# Goal: Implement LoginForm Component

Implement a functional `LoginForm` component in React with TypeScript, connected to the authentication system and following all project conventions.

## Proposed Changes

### Authentication Logic

#### [MODIFY] [useAuth.ts](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents-skills/src/hooks/useAuth.ts)

- Replace mock logic in the `login` function with a call to `authService.loginUser`.
- Ensure proper error handling and state management (`isLoading`, `error`).

### Components

#### [NEW] [LoginForm.tsx](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents-skills/src/components/LoginForm.tsx)

- Implement the form using `React Hook Form` and `zodResolver`.
- Use `loginSchema` from `@/utils/validators`.
- Use `Input` and `Button` components from `@/components/ui/`.
- Handle form submission by calling `login` from `useAuth`.
- Display API errors using the `error` prop on inputs or a general error message if needed.

#### [NEW] [LoginForm.module.css](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents-skills/src/components/LoginForm.module.css)

- Add styles for the form layout.

### Testing

#### [NEW] [LoginForm.test.tsx](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents-skills/src/components/LoginForm.test.tsx)

- Implement tests covering the 6 mandatory cases:
  1. Render basic.
  2. Field validation (email/password).
  3. Happy path (successful login).
  4. Loading state (disabled button).
  5. API Error display.

## Verification Plan

### Automated Tests

- Run `npm test src/components/LoginForm.test.tsx` to verify the component behavior.
- Run `npm test` to ensure no regressions in other parts of the system.

### Manual Verification

- Since I don't have a running backend, verification will rely on tests and mocking.
- If a playground or dev server is available, I could try to render it there (though not strictly required if tests pass).
