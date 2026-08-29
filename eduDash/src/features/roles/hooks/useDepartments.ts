import { useQuery } from '@tanstack/react-query';
import { getDepartmentsApi } from '../api/roles.api';
import { DepartmentItem } from '../types/roles';

export const useDepartments = () => {
  return useQuery<DepartmentItem[], Error, string[]>({
    queryKey: ['system', 'departments'],
    queryFn: getDepartmentsApi,
    select: (departments) => departments.map((d) => d.name),
  });
};
