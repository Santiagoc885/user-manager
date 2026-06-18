import type { LoginResponse, ApiErrorResponse } from '@/types/user';

export const login = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data: LoginResponse | ApiErrorResponse = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error || 'Error al iniciar sesión');
  }

  return data as LoginResponse;
};
