import type { Role } from '../types/common';
import {
  FiActivity,
  FiBox,
  FiCompass,
  FiGrid,
  FiHome,
  FiMap,
  FiPackage,
  FiSend,
  FiTool,
  FiTruck,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';

export interface NavItem {
  label: string;
  path: string;
  icon: IconType;
}

export const navByRole: Record<Role, NavItem[]> = {
  ADMIN: [
    { label: 'Overview', path: '/admin', icon: FiHome },
    { label: 'Users', path: '/admin/users', icon: FiUsers },
    { label: 'Warehouses', path: '/admin/warehouses', icon: FiMap },
    { label: 'Drones', path: '/admin/drones', icon: FiCompass },
    { label: 'Deliveries', path: '/admin/deliveries', icon: FiTruck },
  ],
  CUSTOMER: [
    { label: 'Dashboard', path: '/customer', icon: FiHome },
    { label: 'Book delivery', path: '/customer/create-delivery', icon: FiSend },
    { label: 'My deliveries', path: '/customer/deliveries', icon: FiPackage },
    { label: 'Profile', path: '/customer/profile', icon: FiUser },
  ],
  WAREHOUSE_MANAGER: [
    { label: 'Hub overview', path: '/warehouse', icon: FiGrid },
    { label: 'Package intake', path: '/warehouse/packages', icon: FiBox },
  ],
  DRONE_OPERATOR: [
    { label: 'Fleet command', path: '/operator', icon: FiCompass },
    { label: 'Dispatch console', path: '/operator/dispatch', icon: FiActivity },
    { label: 'Maintenance logs', path: '/operator/maintenance', icon: FiTool },
  ],
};

export const roleLabel: Record<Role, string> = {
  ADMIN: 'Admin Control Center',
  CUSTOMER: 'Customer Portal',
  WAREHOUSE_MANAGER: 'Warehouse Manager',
  DRONE_OPERATOR: 'Drone Operator Hub',
};
