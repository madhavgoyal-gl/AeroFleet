export type WarehouseStatus = 'ACTIVE' | 'INACTIVE';

export interface WarehouseResponse {
  id: number;
  warehouseCode: string;
  warehouseName: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  managerId: number;
  managerName: string;
  managerPhone: string;
  status: WarehouseStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateWarehouseRequest {
  warehouseCode: string;
  warehouseName: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  managerId: number;
  managerName: string;
  managerPhone: string;
  status: WarehouseStatus;
}

export type PackageType = 'OTHER' | 'ELECTRONICS' | 'CLOTHING' | 'MEDICINE' | 'DOCUMENT' | 'GROCERY' | 'FOOD';
export type PackageStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface PackageResponse {
  id: number;
  packageCode: string;
  customerId: number;
  warehouseId: number;
  receiverName: string;
  receiverPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  packageType: PackageType;
  status: PackageStatus;
  verificationRemark?: string;
  verifiedBy?: number;
  verifiedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreatePackageRequest {
  packageCode: string;
  customerId: number;
  warehouseId: number;
  receiverName: string;
  receiverPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  packageType: PackageType;
}

export interface VerifyPackageRequest {
  verificationRemark: string;
  verifiedBy: number;
}

export interface RejectPackageRequest {
  rejectionReason: string;
  rejectedBy: number;
}
