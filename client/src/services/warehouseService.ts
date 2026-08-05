import apiClient from './apiClient';
import type { ApiResponse } from '../types/common';
import type {
  CreatePackageRequest,
  CreateWarehouseRequest,
  PackageResponse,
  RejectPackageRequest,
  VerifyPackageRequest,
  WarehouseResponse,
} from '../types/warehouse';

export const warehouseService = {
  create: (payload: CreateWarehouseRequest) =>
    apiClient
      .post<ApiResponse<WarehouseResponse>>('/warehouses', payload)
      .then((r) => r.data.data),

  getAll: () =>
    apiClient.get<ApiResponse<WarehouseResponse[]>>('/warehouses').then((r) => r.data.data),

  getById: (id: number) =>
    apiClient.get<ApiResponse<WarehouseResponse>>(`/warehouses/${id}`).then((r) => r.data.data),

  createPackage: (payload: CreatePackageRequest) =>
    apiClient.post<ApiResponse<PackageResponse>>('/packages', payload).then((r) => r.data.data),

  verifyPackage: (packageId: number, payload: VerifyPackageRequest) =>
    apiClient
      .patch<ApiResponse<PackageResponse>>(`/packages/${packageId}/verify`, payload)
      .then((r) => r.data.data),

  rejectPackage: (packageId: number, payload: RejectPackageRequest) =>
    apiClient
      .patch<ApiResponse<PackageResponse>>(`/packages/${packageId}/reject`, payload)
      .then((r) => r.data.data),
};
