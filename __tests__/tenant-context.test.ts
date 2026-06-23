import { assertTenantAccess, isFeatureEnabled, mapConfigRow, resolveTenantSlug } from '../lib/tenant';
import type { TenantContext } from '../lib/tenant';

const baseCtx: TenantContext = {
  tenant: { id: 't1', slug: 'acme', name: 'Acme Corp' },
  config: {
    tenantId: 't1',
    brandColor: '#2563eb',
    logoUrl: null,
    featureFlags: { analytics: true, exports: false },
  },
  role: 'member',
  userId: 'u1',
};

describe('tenant context', () => {
  it('maps config rows from Supabase', () => {
    const config = mapConfigRow({
      tenant_id: '00000000-0000-0000-0000-000000000001',
      brand_color: '#ff0000',
      logo_url: '/logo.png',
      feature_flags: { analytics: false, exports: true },
    });
    expect(config.brandColor).toBe('#ff0000');
    expect(config.featureFlags.exports).toBe(true);
  });

  it('checks feature flags', () => {
    expect(isFeatureEnabled(baseCtx, 'analytics')).toBe(true);
    expect(isFeatureEnabled(baseCtx, 'exports')).toBe(false);
  });

  it('enforces role access', () => {
    expect(() => assertTenantAccess(baseCtx, ['owner'])).toThrow();
    expect(() => assertTenantAccess({ ...baseCtx, role: 'owner' }, ['owner'])).not.toThrow();
  });

  it('resolves tenant slug from subdomain or path', () => {
    expect(resolveTenantSlug('acme.app.example.com')).toBe('acme');
    expect(resolveTenantSlug('localhost:3000', 'beta-co')).toBe('beta-co');
    expect(resolveTenantSlug('www.example.com')).toBeNull();
  });
});
