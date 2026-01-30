import { useQuery } from '@tanstack/react-query';
import { API_ENDPOINTS } from '@/constants';
import apiClient from '@/services/api';
import type { ApiResponse } from '@/types';

//Dummy type for organization
interface Organization {
  orgId: string;
  orgName: string;
}

//Dummy type for organizations
type Organizations = ApiResponse<Organization>;

// Get Organization Details
export function useGetOrganizationById(orgId: string) {
  return useQuery<Organizations>({
    queryKey: ['organization', orgId],
    queryFn: async () => {
      const response = await apiClient.get<Organizations>(
        API_ENDPOINTS.GET_ORGANIZATION_BY_ID(orgId)
      );
      return response.data;
    },
    enabled: !!orgId, // Only run query if orgId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
