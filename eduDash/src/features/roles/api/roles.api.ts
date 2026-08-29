import { apiClient } from '../../../api/axios';
import {
  RoleItem,
  CreateRolePayload,
  CreateRoleResponse,
  ServerRoleItem,
  GetRolesResponse,
  DepartmentItem,
  GetDepartmentsResponse,
  SystemModuleItem,
  GetModulesResponse,
} from '../types/roles';

// POST /roles - Create a new role and its permissions
export const createRoleApi = async (
  payload: CreateRolePayload
): Promise<RoleItem> => {
  const response = await apiClient.post<CreateRoleResponse>('/roles', payload);
  return response.data.data;
};

// GET /roles - Fetch all roles
export const getRolesApi = async (): Promise<ServerRoleItem[]> => {
  const response = await apiClient.get<GetRolesResponse>('/roles');
  return response.data.data;
};

// GET /system/departments - Fetch all system departments
export const getDepartmentsApi = async (): Promise<DepartmentItem[]> => {
  const response = await apiClient.get<GetDepartmentsResponse>('/system/departments');
  return response.data.data;
};

// GET /system/modules - Fetch all system modules
export const getModulesApi = async (): Promise<SystemModuleItem[]> => {
  const response = await apiClient.get<GetModulesResponse>('/system/modules');
  return response.data.data;
};
