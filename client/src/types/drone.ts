export type DroneStatus =
  | 'AVAILABLE'
  | 'BUSY'
  | 'CHARGING'
  | 'MAINTENANCE'
  | 'OFFLINE';

export interface DroneResponse {
  id: number;
  droneCode: string;
  serialNumber: string;
  model: string;
  manufacturer: string;
  maxPayload: number;
  batteryPercentage: number;
  currentLatitude: number;
  currentLongitude: number;
  warehouseId: number;
  operatorId: number;
  status: DroneStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDroneRequest {
  droneCode: string;
  serialNumber: string;
  model: string;
  manufacturer: string;
  maxPayload: number;
  currentLatitude: number;
  currentLongitude: number;
  warehouseId: number;
  operatorId: number;
  status: DroneStatus;
}

export interface UpdateBatteryRequest {
  batteryPercentage: number;
}

export interface UpdateDroneStatusRequest {
  status: DroneStatus;
}

export type MaintenanceType = 'ROUTINE' | 'REPAIR' | 'INSPECTION';
export type MaintenanceStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface MaintenanceResponse {
  id: number;
  droneId: number;
  maintenanceType: MaintenanceType;
  description: string;
  maintenanceDate: string;
  nextMaintenanceDate: string;
  status: MaintenanceStatus;
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMaintenanceRequest {
  droneId: number;
  maintenanceType: MaintenanceType;
  description: string;
  maintenanceDate: string;
  nextMaintenanceDate: string;
  remarks?: string;
}
