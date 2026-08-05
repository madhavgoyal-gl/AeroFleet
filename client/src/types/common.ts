// Generic envelope every AeroFleet service response is wrapped in.
// See AeroFleet_Documentation.md section 5 -- every endpoint returns this shape.
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export type Role = 'ADMIN' | 'CUSTOMER' | 'WAREHOUSE_MANAGER' | 'DRONE_OPERATOR';

// Backend returns roles prefixed, e.g. "ROLE_CUSTOMER" (doc section 3).
export type BackendRole = `ROLE_${Role}`;

export const stripRolePrefix = (role: string): Role =>
  role.replace('ROLE_', '') as Role;
