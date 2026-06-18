import type { UserFormData, UserResponse, ApiErrorResponse } from '@/types/user';

export const getUsers = async (): Promise<UserResponse[]> => {
  const response = await fetch('/api/users');
  const data: UserResponse[] | ApiErrorResponse = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error || 'Error al obtener usuarios');
  }

  return data as UserResponse[];
};

export const createUser = async (
  userData: UserFormData
): Promise<UserResponse> => {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data: UserResponse | ApiErrorResponse = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error || 'Error al crear usuario');
  }

  return data as UserResponse;
};

export const updateUser = async (
  id: string,
  userData: UserFormData
): Promise<UserResponse> => {
  const response = await fetch(`/api/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data: UserResponse | ApiErrorResponse = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error || 'Error al actualizar usuario');
  }

  return data as UserResponse;
};

export const deleteUser = async (
  id: string
): Promise<{ message: string }> => {
  const response = await fetch(`/api/users/${id}`, {
    method: 'DELETE',
  });

  const data: { message: string } | ApiErrorResponse = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error || 'Error al eliminar usuario');
  }

  return data as { message: string };
};
