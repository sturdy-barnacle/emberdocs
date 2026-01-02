import { redirect } from 'next/navigation';
import { EMBERDOCS_BASE_ROUTE, EMBERDOCS_THEME } from '@/lib/config';
import './landing.css';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';

// Check if landing page should be shown (only for framework repo)
const SHOW_LANDING = process.env.EMBERDOCS_SHOW_LANDING === 'true';

export default function HomePage() {
  // Default: redirect to docs index (for deployed instances)
  if (!SHOW_LANDING) {
    redirect(`${EMBERDOCS_BASE_ROUTE}/index` as any);
  }

  const theme = EMBERDOCS_THEME;

  // Show marketing landing page (only when EMBERDOCS_SHOW_LANDING=true)
  return (
    <>
      <header className="landing-header">
        <div className="landing-container">
          <nav className="landing-nav">
            <a href="/" className="landing-logo">
              <div className="logo-mark"></div>
              EmberDocs
            </a>
            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="/docs/getting-started/introduction">Docs</a></li>
              <li><a href="https://github.com/sturdy-barnacle/emberdocs" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
            <a href="/docs/getting-started/introduction" className="btn btn-primary">Get Started →</a>
          </nav>
        </div>
      </header>

      <main>
        <Hero theme={theme} />
        <Features theme={theme} />

        {/* Comparison table - shown in both themes */}
        <section className="comparison">
          <div className="landing-container">
            <h2>Why EmberDocs?</h2>

            <div className="comparison-table">
              <div className="comparison-row comparison-header">
                <div className="comparison-cell">Feature</div>
                <div className="comparison-cell">EmberDocs</div>
                <div className="comparison-cell">The one that starts with a "D"</div>
                <div className="comparison-cell">The one that starts with a "G"</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Setup time</div>
                <div className="comparison-cell">Typically 2 minutes</div>
                <div className="comparison-cell">15 minutes</div>
                <div className="comparison-cell">5 minutes</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Zero config</div>
                <div className="comparison-cell check">✓</div>
                <div className="comparison-cell cross">✗</div>
                <div className="comparison-cell">Partial</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Self-hosted (free)</div>
                <div className="comparison-cell check">✓</div>
                <div className="comparison-cell check">✓</div>
                <div className="comparison-cell cross">✗</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Privacy-first</div>
                <div className="comparison-cell check">✓</div>
                <div className="comparison-cell cross">✗</div>
                <div className="comparison-cell cross">✗</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Easy deployment</div>
                <div className="comparison-cell check">✓</div>
                <div className="comparison-cell cross">✗</div>
                <div className="comparison-cell cross">✗</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container">
          <p>EmberDocs - Free self-hosted documentation framework</p>
        </div>
      </footer>
    </>
  );
}
