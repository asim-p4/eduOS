import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { createAdmissionApi } from '../api/admissions.api';
import {
  AdmissionFormValues,
  ServerAdmissionItem,
  ApiErrorResponse,
} from '../types/admissions';

export const useCreateAdmission = () => {
  const queryClient = useQueryClient();

  return useMutation<ServerAdmissionItem, AxiosError<ApiErrorResponse>, AdmissionFormValues>({
    mutationFn: createAdmissionApi,
    onSuccess: (newAdmission) => {
      // Invalidate queries so any admission tables automatically refresh
      queryClient.invalidateQueries({ queryKey: ['admissions'] });
      console.log('✅ Admission Application Created Successfully:', newAdmission);
    },
  });
};
