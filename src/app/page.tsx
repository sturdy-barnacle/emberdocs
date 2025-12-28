import { redirect } from 'next/navigation';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';
import './landing.css';

// Check if landing page should be shown (only for framework repo)
const SHOW_LANDING = process.env.EMBERDOCS_SHOW_LANDING === 'true';

export default function HomePage() {
  // Default: redirect to docs index (for deployed instances)
  if (!SHOW_LANDING) {
    redirect(`${EMBERDOCS_BASE_ROUTE}/index` as any);
  }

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
        <section className="hero">
          <div className="landing-container">
            <div className="hero-grid">
              <div className="hero-content">
                <h1>
                  Build docs that<br/>
                  <span className="gradient-text">developers actually use</span>
                </h1>
                <p>
                  Zero-config documentation framework for indie developers.
                  Beautiful, fast, and maintainable. Deploy in 30 seconds,
                  customize when you need to.
                </p>
                <a href="#" className="btn btn-primary">npx emberdocs init →</a>

                <div className="stats">
                  <div className="stat">
                    <span className="stat-number">&lt;50ms</span>
                    <span className="stat-label">Search latency</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">30s</span>
                    <span className="stat-label">Setup time</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">Free to self-host</span>
                  </div>
                </div>
              </div>

              <div className="terminal">
                <div className="terminal-header">
                  <div className="terminal-dot dot-red"></div>
                  <div className="terminal-dot dot-yellow"></div>
                  <div className="terminal-dot dot-green"></div>
                </div>
                <div className="terminal-body">
                  <div className="terminal-line">
                    <span className="prompt">$</span>{' '}
                    <span className="command">npx emberdocs init</span> my-docs
                  </div>
                  <div className="terminal-line output">Creating EmberDocs project...</div>
                  <div className="terminal-line output">✓ Created docs/ directory</div>
                  <div className="terminal-line output">✓ Generated example pages</div>
                  <div className="terminal-line output">✓ Installed dependencies</div>
                  <div className="terminal-line success">✓ Ready to go!</div>
                  <div className="terminal-line"><br/></div>
                  <div className="terminal-line">
                    <span className="prompt">$</span>{' '}
                    <span className="command">cd</span> my-docs &&{' '}
                    <span className="command">npm run</span> dev
                  </div>
                  <div className="terminal-line output">Starting development server...</div>
                  <div className="terminal-line success">✓ Server running at http://localhost:3000</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="landing-container">
            <h2>Built for developers</h2>
            <p className="features-subtitle">Modern stack, zero complexity</p>

            <div className="tech-stack">
              <div className="tech-item">
                <h4>Next.js 16</h4>
                <p>App Router, Edge Functions</p>
              </div>
              <div className="tech-item">
                <h4>TypeScript</h4>
                <p>Full type safety</p>
              </div>
              <div className="tech-item">
                <h4>FlexSearch</h4>
                <p>Client-side, &lt;50ms</p>
              </div>
              <div className="tech-item">
                <h4>Tailwind CSS</h4>
                <p>Utility-first styling</p>
              </div>
            </div>
          </div>
        </section>

        <section className="comparison">
          <div className="landing-container">
            <h2>Why EmberDocs?</h2>

            <div className="comparison-table">
              <div className="comparison-row comparison-header">
                <div className="comparison-cell">Feature</div>
                <div className="comparison-cell">EmberDocs</div>
                <div className="comparison-cell">Docusaurus</div>
                <div className="comparison-cell">GitBook</div>
              </div>
              <div className="comparison-row">
                <div className="comparison-cell">Setup time</div>
                <div className="comparison-cell">30 seconds</div>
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
                <div className="comparison-cell">Drop-in integration</div>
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
