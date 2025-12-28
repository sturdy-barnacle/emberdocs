import Link from 'next/link';
import { EMBERDOCS_FOOTER_TEXT, EMBERDOCS_PRIMARY_URL, getFooterLinks } from '@/lib/config';

export function Footer(): JSX.Element | null {
  const footerText = EMBERDOCS_FOOTER_TEXT;
  const footerLinks = getFooterLinks();
  const primaryUrl = EMBERDOCS_PRIMARY_URL;

  // Don't render if no content
  if (!footerText && !footerLinks && !primaryUrl) {
    return null;
  }

  return (
    <footer className="docs-footer">
      <div className="docs-footer-content">
        {footerText && (
          <p className="docs-footer-text">
            {footerText}
          </p>
        )}
        {footerLinks && Object.keys(footerLinks).length > 0 && (
          <nav className="docs-footer-links" aria-label="Footer navigation">
            {Object.entries(footerLinks).map(([label, url]) => {
              const isExternal = url.startsWith('http://') || url.startsWith('https://');
              if (isExternal) {
                return (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="docs-footer-link"
                  >
                    {label}
                  </a>
                );
              }
              return (
                <Link key={label} href={url as any} className="docs-footer-link">
                  {label}
                </Link>
              );
            })}
          </nav>
        )}
        {primaryUrl && (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="docs-footer-link docs-footer-primary"
          >
            Visit Website
          </a>
        )}
      </div>
    </footer>
  );
}

