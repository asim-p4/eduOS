import { apiClient } from '../../../api/axios';
import {
  AdmissionFormValues,
  ServerAdmissionItem,
  CreateAdmissionResponse,
  GetAdmissionsResponse,
} from '../types/admissions';

// POST /admissions - Create a new admission application
export const createAdmissionApi = async (
  payload: AdmissionFormValues
): Promise<ServerAdmissionItem> => {
  const response = await apiClient.post<CreateAdmissionResponse>('/admissions', payload);
  return response.data.data;
};

// GET /admissions - Fetch all admission applications
export const getAdmissionsApi = async (): Promise<ServerAdmissionItem[]> => {
  const response = await apiClient.get<GetAdmissionsResponse>('/admissions');
  return response.data.data;
};
