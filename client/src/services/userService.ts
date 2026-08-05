import apiClient from './apiClient';
import type { ApiResponse } from '../types/common';
import type { UpdateUserProfileRequest, UserProfileResponse } from '../types/user';

export const userService = {
  getProfile: (authUserId: number) =>
    apiClient
      .get<ApiResponse<UserProfileResponse>>(`/users/${authUserId}`)
      .then((r) => r.data.data),

  updateProfile: (authUserId: number, payload: UpdateUserProfileRequest) =>
    apiClient
      .put<ApiResponse<UserProfileResponse>>(`/users/${authUserId}`, payload)
      .then((r) => r.data.data),
};
