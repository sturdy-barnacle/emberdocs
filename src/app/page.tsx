import Link from 'next/link';

const featureList = [
  {
    title: 'Git-native docs',
    detail: 'Version routes from git tags with zero manual config.',
    icon: '🏷️'
  },
  {
    title: 'Instant search',
    detail: 'Client-side search with ⌘K launcher and fast ranking.',
    icon: '⚡'
  },
  {
    title: 'DX-first',
    detail: 'Next.js, TypeScript, Tailwind, and sensible defaults.',
    icon: '🛠️'
  }
];

export default function HomePage() {
  return (
    <main className="page">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="pill mb-4">EmberDocs • Modern Documentation Framework</div>
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-[var(--text)] bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
          EmberDocs
        </h1>
        <p className="text-xl text-[var(--muted)] mb-8 max-w-2xl">
          Beautiful, fast documentation with git-native versioning, instant search, and
          developer-focused design. Built for teams who ship.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Link
            href="/docs/getting-started/introduction"
            className="px-8 py-3 bg-[var(--accent)] text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            View Documentation →
          </Link>
          <Link
            href="https://github.com/sturdy-barnacle/emberdocs"
            className="px-8 py-3 border border-[var(--border)] rounded-lg font-medium hover:bg-[var(--surface)] transition-colors"
          >
            View on GitHub
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {featureList.map((item) => (
          <div key={item.title} className="card hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-semibold mb-2 text-[var(--text)]">{item.title}</h3>
            <p className="text-[var(--muted)] text-sm">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Quick Start Section */}
      <section className="card">
        <h2 className="text-2xl font-bold mb-4 text-[var(--text)]">Quick Start</h2>
        <ol className="space-y-3 mb-6 pl-5 list-decimal">
          <li className="text-[var(--text)]">
            Install dependencies: <code className="bg-[var(--surface)] px-2 py-1 rounded text-sm">npm install</code>
          </li>
          <li className="text-[var(--text)]">
            Start dev server: <code className="bg-[var(--surface)] px-2 py-1 rounded text-sm">npm run dev</code>
          </li>
          <li className="text-[var(--text)]">
            Browse to{' '}
            <Link href="/docs/getting-started/introduction" className="text-[var(--accent)] hover:underline">
              /docs
            </Link>{' '}
            to explore the documentation
          </li>
        </ol>

        <div className="pt-4 border-t border-[var(--border)]">
          <p className="text-sm text-[var(--muted)] mb-3">Learn more:</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/docs/getting-started/introduction" className="text-[var(--accent)] hover:underline">
              Getting Started
            </Link>
            <Link href="https://nextjs.org/docs" className="text-[var(--accent)] hover:underline">
              Next.js Docs
            </Link>
            <Link href="https://tailwindcss.com/docs" className="text-[var(--accent)] hover:underline">
              Tailwind CSS
            </Link>
            <Link href="https://github.com/sturdy-barnacle/emberdocs/tree/main/docs" className="text-[var(--accent)] hover:underline">
              Project Docs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
