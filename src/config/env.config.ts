export const envConfig = {
  orgId: Number(import.meta.env.VITE_ORG_ID),
  baseUrl: import.meta.env.VITE_BASE_URL,
  orgName: import.meta.env.VITE_ORG_NAME,
  companyName: import.meta.env.VITE_COMPANY_NAME,
} as const;



