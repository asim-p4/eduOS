import { useQuery } from '@tanstack/react-query';
import { getRolesApi } from '../api/roles.api';
import { RoleItem, ServerRoleItem } from '../types/roles';

// Pure Transformer: Converts raw MongoDB document to UI RoleItem shape
const transformRolesData = (serverRoles: ServerRoleItem[]): RoleItem[] => {
  return serverRoles.map((role) => {
    const formattedDate = role.updatedAt
      ? new Date(role.updatedAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : 'Today';

    const modulesEnabled = role.permissions
      ? role.permissions.filter((p) => p.actions && p.actions.length > 0).length
      : 0;

    return {
      id: role._id,
      name: role.name,
      description: role.description,
      type: role.type,
      usersCount: role.usersCount || 0,
      modulesEnabled,
      totalModules: role.permissions?.length || 18,
      dashboard: role.department
        ? role.department.replace(/ Dashboard$/i, '')
        : 'None',
      status: role.status,
      lastUpdated: formattedDate,
      isLocked: role.type === 'System',
    };
  });
};

export const useRoles = () => {
  return useQuery<ServerRoleItem[], Error, RoleItem[]>({
    queryKey: ['roles'],
    queryFn: getRolesApi,
    select: transformRolesData,
  });
};
