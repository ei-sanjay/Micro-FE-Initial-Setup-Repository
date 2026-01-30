// Application constants

export const API_ENDPOINTS = {
  GET_ORGANIZATION_BY_ID: (orgId: string) => `partner/orgs/${orgId}`,
} as const;
