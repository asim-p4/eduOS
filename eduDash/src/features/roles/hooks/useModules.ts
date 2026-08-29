import { useQuery } from '@tanstack/react-query';
import { getModulesApi } from '../api/roles.api';
import { SystemModuleItem, ModulePermission } from '../types/roles';

export const useModules = () => {
  return useQuery<SystemModuleItem[], Error, ModulePermission[]>({
    queryKey: ['system', 'modules'],
    queryFn: getModulesApi,
    select: (modules) => modules.map((m) => ({ name: m.name })),
  });
};
