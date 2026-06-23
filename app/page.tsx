import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>Multi-tenant B2B Platform</h1>
      <p>
        Each tenant gets isolated data via PostgreSQL RLS and per-tenant branding config.
        Visit a tenant workspace to see scoped projects.
      </p>
      <ul>
        <li>
          <Link href="/t/acme">Acme Corp workspace</Link>
        </li>
        <li>
          <Link href="/t/beta-co">Beta Co workspace</Link>
        </li>
      </ul>
    </main>
  );
}
