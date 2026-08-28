import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { createRoleApi } from '../api/roles.api';
import { CreateRolePayload, RoleItem, ApiErrorResponse } from '../types/roles';

export const useCreateRole = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<RoleItem, AxiosError<ApiErrorResponse>, CreateRolePayload>({
    mutationFn: createRoleApi,
    onSuccess: (newRole) => {
      // Invalidate roles query so the table automatically re-fetches fresh data
      queryClient.invalidateQueries({ queryKey: ['roles'] });
      console.log('Role created successfully:', newRole);
      navigate('/roles');
    },
  });
};
