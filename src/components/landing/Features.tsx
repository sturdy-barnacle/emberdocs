import { EMBERDOCS_THEME } from '@/lib/config';

interface FeaturesProps {
  theme?: 'dark' | 'light' | 'monochrome';
}

export function Features({ theme }: FeaturesProps): JSX.Element {
  const currentTheme = theme || EMBERDOCS_THEME;

  // Monochrome theme: Feature cards with black icons
  if (currentTheme === 'monochrome') {
    return (
      <section className="features">
        <div className="landing-container">
          <div className="section-header">
            <h2 className="section-title">Everything you need</h2>
            <p className="section-description">
              Built for developers who want simple, fast, and beautiful documentation.
            </p>
          </div>
          
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Search</h3>
              <p>FlexSearch-powered client-side search with keyboard shortcuts. Find anything in milliseconds.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Zero Config</h3>
              <p>Drop in your markdown files. No complex configuration. No build steps. Just works.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile First</h3>
              <p>Responsive design that works perfectly on every device. Touch-optimized navigation.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Git Versioning</h3>
              <p>Version detection from Git tags (routing planned for Phase 02). No manual configuration needed.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Clean Design</h3>
              <p>Beautiful typography and minimal interface. Focus on your content, not the chrome.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔓</div>
              <h3>No Lock-in</h3>
              <p>Your markdown files are portable. Export anytime. Source-available core framework.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Light theme: Feature cards
  if (currentTheme === 'light') {
    return (
      <section className="features">
        <div className="landing-container">
          <h2>Everything you need, nothing you don&apos;t</h2>
          
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Zero Config</h3>
              <p>Drop markdown files in a folder. That&apos;s it. No config files, no manual setup, no deployment headaches.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Instant Search</h3>
              <p>Client-side search returns results in under 50ms for typical queries. No tracking, no external services, works offline.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Git Native</h3>
              <p>Git-native versioning (detection implemented, routing planned for Phase 02). Version tags become versioned docs.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Privacy First</h3>
              <p>No analytics by default. No cookies. No tracking. Privacy-first architecture (no external services).</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Works Everywhere</h3>
              <p>Deploy as a standalone site on Vercel, Netlify, or self-hosted. Works on any platform that supports Next.js.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"></div>
              <h3>Actually Free</h3>
              <p>Full-featured, free to self-host. Unlimited pages, unlimited users. Source-available core framework.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Dark theme: Tech stack badges
  return (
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
            <p>Client-side, &lt;50ms (typical)</p>
          </div>
          <div className="tech-item">
            <h4>Tailwind CSS</h4>
            <p>Utility-first styling</p>
          </div>
        </div>
      </div>
    </section>
  );
}

