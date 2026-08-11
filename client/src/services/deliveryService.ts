import apiClient from './apiClient';
import type { ApiResponse } from '../types/common';
import type {
  AssignDroneRequest,
  CreateDeliveryRequest,
  DeliveryResponse,
  UpdateDeliveryStatusRequest,
} from '../types/delivery';

export const deliveryService = {
  create: (payload: CreateDeliveryRequest) =>
    apiClient
      .post<ApiResponse<DeliveryResponse>>('/deliveries', payload)
      .then((r) => r.data.data),

  getAll: () =>
    apiClient.get<ApiResponse<DeliveryResponse[]>>('/deliveries').then((r) => r.data.data),

  getByCustomer: (customerId: number) =>
    apiClient.get<ApiResponse<DeliveryResponse[]>>(`/deliveries/customer/${customerId}`).then((r) => r.data.data),

  getById: (id: number) =>
    apiClient.get<ApiResponse<DeliveryResponse>>(`/deliveries/${id}`).then((r) => r.data.data),

  assignDrone: (id: number, payload: AssignDroneRequest) =>
    apiClient
      .patch<ApiResponse<DeliveryResponse>>(`/deliveries/${id}/assign-drone`, payload)
      .then((r) => r.data.data),

  updateStatus: (id: number, payload: UpdateDeliveryStatusRequest) =>
    apiClient
      .patch<ApiResponse<DeliveryResponse>>(`/deliveries/${id}/status`, payload)
      .then((r) => r.data.data),

  delete: (id: number) => apiClient.delete<ApiResponse<null>>(`/deliveries/${id}`).then((r) => r.data.data),
};
