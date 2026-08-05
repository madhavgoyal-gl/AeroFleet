import apiClient from './apiClient';
import type { ApiResponse } from '../types/common';
import type { AuthResponse, LoginRequest, ProfileResponse, RegisterRequest } from '../types/auth';

export const authService = {
  register: (payload: RegisterRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/register', payload).then((r) => r.data.data),

  login: (payload: LoginRequest) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/login', payload).then((r) => r.data.data),

  getProfile: () =>
    apiClient.get<ApiResponse<ProfileResponse>>('/auth/profile').then((r) => r.data.data),
};
