import Link from 'next/link';

const featureList = [
  {
    title: 'Git-native docs',
    detail: 'Version routes from git tags with zero manual config.'
  },
  {
    title: 'Instant search',
    detail: 'Client-side FlexSearch with ⌘K/ctrl+k launcher and fast ranking.'
  },
  {
    title: 'DX-first',
    detail: 'Next.js App Router, TypeScript, Tailwind, and sensible defaults.'
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <div className="pill">EmberDocs • MVP scaffold</div>
      <h1 style={{ marginTop: 12, marginBottom: 8, fontSize: '2.4rem' }}>EmberDocs</h1>
      <p className="muted" style={{ marginBottom: 28, maxWidth: 720 }}>
        Modern documentation framework with git-native versioning, instant search, and
        developer-focused design. Explore the specs in <code>docs/</code> and user guides in{' '}
        <code>user-docs/</code>.
      </p>

      <div className="grid cols-3">
        {featureList.map((item) => (
          <div key={item.title} className="card">
            <h3 style={{ margin: '0 0 8px 0' }}>{item.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{item.detail}</p>
          </div>
        ))}
      </div>

      <section style={{ marginTop: 32 }} className="card">
        <h2 style={{ margin: '0 0 12px 0' }}>Get started</h2>
        <ol style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
          <li>Install dependencies with <code>npm install</code>.</li>
          <li>Run <code>npm run dev</code> to start the Next.js dev server.</li>
          <li>
            Read the specs in <code>docs/</code> and user guides in <code>user-docs/</code>.
          </li>
        </ol>
        <p className="muted" style={{ marginTop: 12 }}>
          Planning lives in <code>docs/planning/</code> and daily logs in <code>docs/progress/</code>
          . Keep contributor guidelines in <code>AGENTS.md</code>, <code>claude.md</code>, and{' '}
          <code>.cursorrules</code> synced.
        </p>
        <div style={{ marginTop: 14 }}>
          <Link href="https://nextjs.org/docs">Next.js docs</Link>
          {' • '}
          <Link href="https://tailwindcss.com/docs">Tailwind docs</Link>
          {' • '}
          <Link href="https://github.com/sturdy-barnacle/emberdocs/tree/main/docs">
            Project docs
          </Link>
        </div>
      </section>
    </main>
  );
}
