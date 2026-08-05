import type { Role } from './common';

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  message?: string;
}

export interface ProfileResponse {
  id: number;
  email: string;
  role: string;
  enabled: boolean;
}
