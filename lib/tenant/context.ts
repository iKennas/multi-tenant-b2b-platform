import { z } from 'zod';
import type { TenantConfig, TenantContext, TenantRole } from './types';

const featureFlagsSchema = z.object({
  analytics: z.boolean(),
  exports: z.boolean(),
});

const configRowSchema = z.object({
  tenant_id: z.string().uuid(),
  brand_color: z.string(),
  logo_url: z.string().nullable(),
  feature_flags: featureFlagsSchema,
});

export function mapConfigRow(row: unknown): TenantConfig {
  const parsed = configRowSchema.parse(row);
  return {
    tenantId: parsed.tenant_id,
    brandColor: parsed.brand_color,
    logoUrl: parsed.logo_url,
    featureFlags: parsed.feature_flags,
  };
}

export function assertTenantAccess(
  ctx: TenantContext,
  requiredRoles: TenantRole[] = ['owner', 'admin', 'member']
): void {
  if (!requiredRoles.includes(ctx.role)) {
    throw new Error(`Role ${ctx.role} cannot perform this action`);
  }
}

export function isFeatureEnabled(ctx: TenantContext, feature: keyof TenantConfig['featureFlags']): boolean {
  return ctx.config.featureFlags[feature] === true;
}

export function resolveTenantSlug(host: string, pathSlug?: string): string | null {
  const hostname = host.split(':')[0];
  const subdomain = hostname.split('.')[0];
  const reserved = new Set(['www', 'localhost', '127', '0']);
  if (subdomain && !reserved.has(subdomain) && hostname.includes('.')) {
    return subdomain;
  }
  return pathSlug ?? null;
}
