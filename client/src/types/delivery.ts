export type DeliveryStatus =
  | 'PENDING'
  | 'DRONE_ASSIGNED'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'FAILED';

export interface DeliveryResponse {
  id: number;
  deliveryCode: string;
  packageId: number;
  customerId: number;
  warehouseId: number;
  droneId: number | null;
  deliveryAddress: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  estimatedDistance: number;
  estimatedTime: number;
  deliveryStatus: DeliveryStatus;
  assignedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDeliveryRequest {
  packageId: number;
  customerId: number;
  warehouseId: number;
  deliveryAddress: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  estimatedDistance: number;
  estimatedTime: number;
}


export interface AssignDroneRequest {
  droneId: number;
}

export interface UpdateDeliveryStatusRequest {
  deliveryStatus: DeliveryStatus;
}
