import { EMBERDOCS_THEME } from '@/lib/config';
import { CodeSnippet } from './CodeSnippet';

interface HeroProps {
  theme?: 'dark' | 'light' | 'monochrome';
}

export function Hero({ theme }: HeroProps): JSX.Element {
  const currentTheme = theme || EMBERDOCS_THEME;

  // Monochrome theme: Large typography, centered layout
  if (currentTheme === 'monochrome') {
    return (
      <>
        <section className="hero">
          <div className="landing-container">
            <div className="hero-content">
              <h1>Documentation<br/>without the hassle</h1>
              <p className="hero-subtitle">
                Write in markdown. Deploy in seconds. No configuration required.
              </p>
              
              <div className="hero-cta">
                <a href="/docs/getting-started/introduction" className="btn btn-primary">Start Building</a>
                <a href="/docs/getting-started/introduction" className="btn btn-secondary">View Demo</a>
              </div>

              <CodeSnippet theme={currentTheme} />
            </div>
          </div>
        </section>

        <section className="landing-container">
          <div className="stats">
            <div className="stat">
              <div className="stat-number">&lt;50ms</div>
              <div className="stat-label">Search speed (typical)</div>
            </div>
            <div className="stat">
              <div className="stat-number">2 min</div>
              <div className="stat-label">Setup time (typical)</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free to self-host</div>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Light theme: Centered single column layout
  if (currentTheme === 'light') {
    return (
      <section className="hero">
        <div className="landing-container">
          <div className="hero-content">
            <h1>Documentation that doesn&apos;t suck</h1>
            <p>Beautiful docs in typically 2 minutes. Zero config. Works everywhere.</p>
            
            <div className="hero-cta">
              <a href="/docs/getting-started/introduction" className="btn btn-primary">Get Started</a>
              <a href="/docs/getting-started/introduction" className="btn btn-secondary">View Demo</a>
            </div>

            <CodeSnippet theme={currentTheme} />
          </div>
        </div>
      </section>
    );
  }

  // Dark theme: Two-column grid layout
  return (
    <section className="hero">
      <div className="landing-container">
        <div className="hero-grid">
          <div className="hero-content">
            <h1>
              Build docs that<br/>
              <span className="gradient-text">developers won't mind using</span>
            </h1>
            <p>
              Zero-config documentation framework for indie developers and product marketers
              Beautiful, fast, and maintainable. Clone, install, run.
              Customize when you need to. (or not)
            </p>
            <a href="/docs/getting-started/introduction" className="btn btn-primary">Get Started →</a>

            <div className="stats">
              <div className="stat">
                <span className="stat-number">&lt;50ms</span>
                <span className="stat-label">Search latency (typical)</span>
              </div>
              <div className="stat">
                <span className="stat-number">2 min</span>
                <span className="stat-label">Setup time (typical)</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Free to self-host</span>
              </div>
            </div>
          </div>

          <CodeSnippet theme={currentTheme} />
        </div>
      </div>
    </section>
  );
}

