import axios, { AxiosError } from 'axios';
import type { AuthResponse, AuthError, LoginCredentials } from '../types/auth.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function loginUser(credentials: LoginCredentials): Promise<AuthResponse> {
  try {
    const response = await apiClient.post<AuthResponse>('/api/auth/login', credentials);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const authError: AuthError = {
        message: error.response?.data?.message || 'Error de autenticación',
        code: error.response?.data?.code || 'NETWORK_ERROR',
        statusCode: error.response?.status || 500,
      };
      throw authError;
    }
    throw {
      message: 'Error de conexión',
      code: 'NETWORK_ERROR',
      statusCode: 500,
    } as AuthError;
  }
}

export async function logoutUser(token: string): Promise<void> {
  try {
    await apiClient.post('/api/auth/logout', null, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    if (error instanceof AxiosError) {
      const authError: AuthError = {
        message: error.response?.data?.message || 'Error al cerrar sesión',
        code: 'NETWORK_ERROR',
        statusCode: error.response?.status || 500,
      };
      throw authError;
    }
    throw {
      message: 'Error de conexión',
      code: 'NETWORK_ERROR',
      statusCode: 500,
    } as AuthError;
  }
}

export async function refreshToken(token: string): Promise<AuthResponse> {
  try {
    const response = await apiClient.post<AuthResponse>('/api/auth/refresh', null, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const authError: AuthError = {
        message: 'Sesión expirada',
        code: 'INVALID_CREDENTIALS',
        statusCode: error.response?.status || 401,
      };
      throw authError;
    }
    throw {
      message: 'Error de conexión',
      code: 'NETWORK_ERROR',
      statusCode: 500,
    } as AuthError;
  }
}
