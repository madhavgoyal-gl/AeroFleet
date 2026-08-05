import apiClient from './apiClient';
import type { ApiResponse } from '../types/common';
import type {
  CreateDroneRequest,
  CreateMaintenanceRequest,
  DroneResponse,
  MaintenanceResponse,
  UpdateBatteryRequest,
  UpdateDroneStatusRequest,
} from '../types/drone';

export const droneService = {
  create: (payload: CreateDroneRequest) =>
    apiClient.post<ApiResponse<DroneResponse>>('/drones', payload).then((r) => r.data.data),

  getAll: () => apiClient.get<ApiResponse<DroneResponse[]>>('/drones').then((r) => r.data.data),

  getById: (id: number) =>
    apiClient.get<ApiResponse<DroneResponse>>(`/drones/${id}`).then((r) => r.data.data),

  getByWarehouse: (warehouseId: number) =>
    apiClient
      .get<ApiResponse<DroneResponse[]>>(`/drones/warehouse/${warehouseId}`)
      .then((r) => r.data.data),

  updateBattery: (id: number, payload: UpdateBatteryRequest) =>
    apiClient
      .patch<ApiResponse<DroneResponse>>(`/drones/${id}/battery`, payload)
      .then((r) => r.data.data),

  updateStatus: (id: number, payload: UpdateDroneStatusRequest) =>
    apiClient
      .patch<ApiResponse<DroneResponse>>(`/drones/${id}/status`, payload)
      .then((r) => r.data.data),

  createMaintenance: (payload: CreateMaintenanceRequest) =>
    apiClient
      .post<ApiResponse<MaintenanceResponse>>('/maintenance', payload)
      .then((r) => r.data.data),

  getAllMaintenance: () =>
    apiClient.get<ApiResponse<MaintenanceResponse[]>>('/maintenance').then((r) => r.data.data),

  getMaintenanceByDrone: (droneId: number) =>
    apiClient
      .get<ApiResponse<MaintenanceResponse[]>>(`/maintenance/drone/${droneId}`)
      .then((r) => r.data.data),
};
