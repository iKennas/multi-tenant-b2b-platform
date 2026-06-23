import { resolveTenantSlug } from '@/lib/tenant';

interface Props {
  params: Promise<{ slug: string }>;
}

const DEMO_TENANTS: Record<string, { name: string; brandColor: string; projects: string[] }> = {
  acme: { name: 'Acme Corp', brandColor: '#2563eb', projects: ['Q1 rollout', 'Partner API'] },
  'beta-co': { name: 'Beta Co', brandColor: '#059669', projects: ['Pilot program'] },
};

export default async function TenantPage({ params }: Props) {
  const { slug } = await params;
  const tenant = DEMO_TENANTS[slug];

  if (!tenant) {
    return <p>Tenant not found. RLS would block cross-tenant reads in production.</p>;
  }

  return (
    <main>
      <header style={{ borderLeft: `4px solid ${tenant.brandColor}`, paddingLeft: '1rem' }}>
        <h1>{tenant.name}</h1>
        <p style={{ color: '#64748b' }}>Slug: {slug} · resolved via {resolveTenantSlug('localhost', slug)}</p>
      </header>
      <section>
        <h2>Projects (tenant-scoped)</h2>
        <ul>
          {tenant.projects.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
