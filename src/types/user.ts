export type UserRole = 'user' | 'admin';

export interface AuthUser {
  id: string;
  nombre: string;
  email: string;
  role: UserRole;
}

export interface SessionUser {
  id?: string;
  nombre: string;
  email: string;
  role: UserRole;
}

export interface UserFormData {
  nombre: string;
  cc: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface UserResponse {
  _id: string;
  nombre: string;
  cc: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  user: AuthUser;
  token: string;
}

export interface ApiErrorResponse {
  error: string;
}
