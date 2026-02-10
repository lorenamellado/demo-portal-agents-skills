import { useState, useCallback } from 'react';
import type { User, LoginCredentials } from '../types/auth.types';

interface UseAuthReturn {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
}

const MOCK_USER: User = {
  id: '1',
  email: 'usuario@empresa.com',
  name: 'María García',
  role: 'admin',
  createdAt: '2024-01-15T10:30:00Z',
};

const MOCK_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ1c3VhcmlvQGVtcHJlc2EuY29tIn0';

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (_credentials: LoginCredentials): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      // Stub: simula delay de red
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Stub: devuelve datos mock
      setUser(MOCK_USER);
      setToken(MOCK_TOKEN);
    } catch {
      setError('Error al iniciar sesión');
      throw new Error('Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);

    try {
      // Stub: simula delay de red
      await new Promise((resolve) => setTimeout(resolve, 300));

      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    user,
    token,
    isLoading,
    isAuthenticated: !!user && !!token,
    login,
    logout,
    error,
  };
}
