import { tokens } from '../theme/theme';
import type { DroneStatus } from '../types/drone';
import type { DeliveryStatus } from '../types/delivery';
import type { PackageStatus } from '../types/warehouse';

export const droneStatusColor: Record<DroneStatus, string> = {
  AVAILABLE: tokens.success,
  BUSY: tokens.accent,
  CHARGING: tokens.secondary,
  MAINTENANCE: tokens.danger,
  OFFLINE: '#6B7686',
};

export const deliveryStatusColor: Record<DeliveryStatus, string> = {
  PENDING: '#6B7686',
  DRONE_ASSIGNED: tokens.primary,
  PICKED_UP: tokens.accent,
  IN_TRANSIT: tokens.accent,
  DELIVERED: tokens.success,
  CANCELLED: tokens.danger,
  FAILED: tokens.danger,
};

export const packageStatusColor: Record<PackageStatus, string> = {
  PENDING: tokens.secondary,
  VERIFIED: tokens.success,
  REJECTED: tokens.danger,
};
