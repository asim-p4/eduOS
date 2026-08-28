import { apiClient } from '../../../api/axios';
import { RoleItem, CreateRolePayload, CreateRoleResponse } from '../types/roles';

// POST /roles - Create a new role and its permissions
export const createRoleApi = async (
  payload: CreateRolePayload
): Promise<RoleItem> => {
  const response = await apiClient.post<CreateRoleResponse>('/roles', payload);
  return response.data.data;
};
