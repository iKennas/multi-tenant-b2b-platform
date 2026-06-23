# Multi-tenant B2B Platform

A Next.js reference app for B2B SaaS where every customer (tenant) gets isolated data, branding, and feature flags — enforced at the database layer with Supabase Row Level Security.

## Overview

- **Tenant isolation** via PostgreSQL RLS policies (`supabase/migrations/`)
- **Per-tenant config** — brand color, logo, feature flags in `tenant_config`
- **Subdomain or path routing** — `lib/tenant/context.ts` resolves the active tenant
- **Role-based access** — owner / admin / member checks before sensitive actions

## Stack

Next.js 15 · React 19 · TypeScript · Supabase · PostgreSQL RLS

## Project layout

```
app/                  # Next.js routes and API
lib/tenant/           # Tenant context, Supabase client, helpers
supabase/migrations/  # Schema + RLS policies
__tests__/            # Unit tests for tenant logic
```

## Quick start

```bash
cp .env.example .env.local   # add your Supabase keys
npm install
npm run dev
```

Apply migrations with the Supabase CLI:

```bash
supabase db push
```

Open [http://localhost:3000/t/acme](http://localhost:3000/t/acme) for a demo tenant workspace.

## How RLS works here

1. Users belong to tenants through `tenant_members`.
2. JWT claims carry `tenant_id`; `current_tenant_id()` reads it in SQL.
3. `projects` policies only return rows where `tenant_id` matches the claim **and** the user is a member.

Cross-tenant reads fail silently (empty result) rather than leaking data.

## Tests & CI

```bash
npm test
npm run typecheck
```

GitHub Actions runs tests, typecheck, and production build on every push.

## License

MIT
