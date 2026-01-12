export interface User {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'doctor' | 'recepcion';
  fullName: string;
  email: string;
  isActive: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: Omit<User, 'password'>;
  message?: string;
  token?: string;
}