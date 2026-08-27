export type RoleType = 'System' | 'Custom';
export type RoleStatus = 'Active' | 'Inactive';

export interface RoleItem {
  id: string;
  name: string;
  description: string;
  type: RoleType;
  usersCount: number;
  modulesEnabled: number;
  totalModules: number;
  dashboard: string;
  status: RoleStatus;
  lastUpdated: string;
  isLocked?: boolean;
}

export interface RolesKpiData {
  totalRoles: {
    count: number;
    systemCount: number;
    customCount: number;
  };
  assignedUsers: {
    count: number;
    subtitle: string;
  };
  permissionModules: {
    count: number;
    subtitle: string;
  };
  customRoles: {
    count: number;
    subtitle: string;
  };
}

export type RoleTypeFilter = 'all' | 'system' | 'custom';
export type RoleStatusFilter = 'all' | 'active' | 'inactive';

// Screen 2: Add Role & Permissions Types
export type PermissionAction = 'view' | 'create' | 'edit' | 'delete' | 'manage';

export interface ModulePermission {
  id: string;
  name: string;
  actions: Record<PermissionAction, boolean>;
}

export interface AddRoleFormValues {
  roleName: string;
  description: string;
  department: string;
  permissions: Record<string, Record<PermissionAction, boolean>>;
}
