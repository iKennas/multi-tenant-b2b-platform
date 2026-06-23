import { NextResponse } from 'next/server';
import { mapConfigRow } from '@/lib/tenant';

const DEMO_CONFIG: Record<string, object> = {
  acme: {
    tenant_id: '00000000-0000-0000-0000-000000000001',
    brand_color: '#2563eb',
    logo_url: null,
    feature_flags: { analytics: true, exports: true },
  },
  'beta-co': {
    tenant_id: '00000000-0000-0000-0000-000000000002',
    brand_color: '#059669',
    logo_url: '/beta-logo.svg',
    feature_flags: { analytics: true, exports: false },
  },
};

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = DEMO_CONFIG[slug];
  if (!row) {
    return NextResponse.json({ error: 'Tenant not found' }, { status: 404 });
  }
  return NextResponse.json(mapConfigRow(row));
}
