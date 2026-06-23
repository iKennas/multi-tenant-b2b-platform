export type TenantRole = 'owner' | 'admin' | 'member';

export interface Tenant {
  id: string;
  slug: string;
  name: string;
}

export interface TenantConfig {
  tenantId: string;
  brandColor: string;
  logoUrl: string | null;
  featureFlags: {
    analytics: boolean;
    exports: boolean;
  };
}

export interface TenantContext {
  tenant: Tenant;
  config: TenantConfig;
  role: TenantRole;
  userId: string;
}
