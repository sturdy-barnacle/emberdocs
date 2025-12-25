import Link from 'next/link';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';

const stats = [
  { number: '<50ms', label: 'Search latency' },
  { number: '30s', label: 'Setup time' },
  { number: '100%', label: 'Free OSS' },
];

const techStack = [
  { name: 'Next.js 14', description: 'App Router, Edge Functions' },
  { name: 'TypeScript', description: 'Full type safety' },
  { name: 'FlexSearch', description: 'Client-side, <50ms' },
  { name: 'Tailwind CSS', description: 'Utility-first styling' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-[100px] max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
          {/* Hero Content */}
          <div>
            <h1 className="text-[48px] font-bold tracking-[-0.02em] mb-5" style={{ lineHeight: '1.2' }}>
              Build docs that<br/>
              <span className="bg-gradient-to-br from-[var(--purple)] to-[var(--amber)] bg-clip-text text-transparent">
                developers actually use
              </span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-8" style={{ lineHeight: '1.6' }}>
              Zero-config documentation framework for indie developers. Beautiful, fast, and maintainable. Deploy in 30 seconds, customize when you need to.
            </p>
            <Link
              href={`${EMBERDOCS_BASE_ROUTE}/getting-started/introduction` as any}
              className="inline-block px-6 py-3 bg-[var(--purple)] text-white rounded-[8px] font-semibold hover:translate-y-[-1px] hover:shadow-[0_4px_12px_rgba(139,92,246,0.4)] transition-all duration-200 text-base"
            >
              npx emberdocs init →
            </Link>
            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="border-l-2 border-[var(--purple)] pl-4">
                  <div className="text-[32px] font-bold text-[var(--purple)] block">
                    {stat.number}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Demo */}
          <div className="bg-[var(--terminal-bg)] border border-[var(--border)] rounded-[12px] overflow-hidden shadow-[0_20px_25px_-5px_rgba(0,0,0,0.3)]">
            <div className="bg-[var(--terminal-header)] px-4 py-3 border-b border-[var(--border)] flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--error)]" />
              <div className="w-3 h-3 rounded-full bg-[var(--amber)]" />
              <div className="w-3 h-3 rounded-full bg-[var(--success)]" />
            </div>
            <div className="p-6 font-code text-sm" style={{ lineHeight: '1.8' }}>
              <div className="mb-2">
                <span className="text-[var(--success)]">$</span>{' '}
                <span className="text-[var(--amber)]">npx emberdocs init</span> my-docs
              </div>
              <div className="text-[var(--text-tertiary)] mb-2">Creating EmberDocs project...</div>
              <div className="text-[var(--success)] mb-2">✓ Created docs/ directory</div>
              <div className="text-[var(--success)] mb-2">✓ Generated example pages</div>
              <div className="text-[var(--success)] mb-2">✓ Installed dependencies</div>
              <div className="text-[var(--success)] mb-2">✓ Ready to go!</div>
              <div className="mb-2"><br/></div>
              <div className="mb-2">
                <span className="text-[var(--success)]">$</span>{' '}
                <span className="text-[var(--amber)]">cd</span> my-docs &&{' '}
                <span className="text-[var(--amber)]">npm run</span> dev
              </div>
              <div className="text-[var(--text-tertiary)] mb-2">Starting development server...</div>
              <div className="text-[var(--success)]">✓ Server running at http://localhost:3000</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 max-w-[1280px] mx-auto px-8">
        <h2 className="text-center text-[36px] font-bold mb-4">Built for developers</h2>
        <p className="text-center text-lg text-[var(--text-secondary)] mb-15">
          Modern stack, zero complexity
        </p>

        {/* Tech Stack */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-15">
          {techStack.map((tech, idx) => (
            <div
              key={idx}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-[8px] p-5 text-center"
            >
              <h4 className="text-base font-semibold mb-2">{tech.name}</h4>
              <p className="text-sm text-[var(--text-secondary)]">{tech.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="max-w-[1280px] mx-auto px-8">
          <h2 className="text-center text-[36px] font-bold mb-15">Why EmberDocs?</h2>

          <div className="max-w-[900px] mx-auto bg-[var(--bg)] border border-[var(--border)] rounded-[12px] overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] bg-[#1A1F2E] border-b border-[var(--border)]">
              <div className="px-5 py-4 text-base font-semibold">Feature</div>
              <div className="px-5 py-4 text-base font-semibold border-l border-[var(--border)]">EmberDocs</div>
              <div className="px-5 py-4 text-base font-semibold border-l border-[var(--border)]">Docusaurus</div>
              <div className="px-5 py-4 text-base font-semibold border-l border-[var(--border)]">GitBook</div>
            </div>

            {/* Table Rows */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-[var(--border)]">
              <div className="px-5 py-4">Setup time</div>
              <div className="px-5 py-4 border-l border-[var(--border)]">30 seconds</div>
              <div className="px-5 py-4 border-l border-[var(--border)]">15 minutes</div>
              <div className="px-5 py-4 border-l border-[var(--border)]">5 minutes</div>
            </div>

            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-[var(--border)]">
              <div className="px-5 py-4">Zero config</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--success)] font-semibold">✓</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
              <div className="px-5 py-4 border-l border-[var(--border)]">Partial</div>
            </div>

            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-[var(--border)]">
              <div className="px-5 py-4">Self-hosted (free)</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--success)] font-semibold">✓</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--success)] font-semibold">✓</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
            </div>

            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-[var(--border)]">
              <div className="px-5 py-4">Privacy-first</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--success)] font-semibold">✓</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
            </div>

            <div className="grid grid-cols-[2fr_1fr_1fr_1fr]">
              <div className="px-5 py-4">Drop-in integration</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--success)] font-semibold">✓</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
              <div className="px-5 py-4 border-l border-[var(--border)] text-[var(--error)]">✗</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
