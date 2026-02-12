import { useState, useCallback } from "react";
import type { User, LoginCredentials, AuthError } from "../types/auth.types";
import { loginUser, logoutUser } from "@/services/authService";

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
  id: "1",
  email: "usuario@empresa.com",
  name: "María García",
  role: "admin",
  createdAt: "2024-01-15T10:30:00Z",
};

const MOCK_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ1c3VhcmlvQGVtcHJlc2EuY29tIn0";

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await loginUser(credentials);
        setUser(response.user);
        setToken(response.token);

        // En una aplicación real podrías guardar el token en localStorage aquí
        // localStorage.setItem('auth_token', response.token);
      } catch (err) {
        const authError = err as AuthError;
        setError(authError.message);
        throw authError;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(async (): Promise<void> => {
    if (!token) return;

    setIsLoading(true);
    try {
      await logoutUser(token);
    } catch (err) {
      console.error("Error during logout:", err);
    } finally {
      setUser(null);
      setToken(null);
      setIsLoading(false);
    }
  }, [token]);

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
