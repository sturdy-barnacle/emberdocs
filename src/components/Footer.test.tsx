import { render, screen } from '@testing-library/react';

// Mock Next.js Link
jest.mock('next/link', () => {
  return ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { children: React.ReactNode; href: string }) => {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

type FooterLinks = Record<string, string> | undefined;

function renderFooter({
  footerText,
  primaryUrl,
  footerLinks,
}: {
  footerText?: string;
  primaryUrl?: string;
  footerLinks?: FooterLinks;
}): void {
  jest.resetModules();
  jest.doMock('@/lib/config', () => ({
    EMBERDOCS_FOOTER_TEXT: footerText,
    EMBERDOCS_PRIMARY_URL: primaryUrl,
    getFooterLinks: jest.fn(() => footerLinks),
  }));

  const { Footer } = require('./Footer') as typeof import('./Footer');
  render(<Footer />);
}

describe('Footer', () => {
  it('should return null when no content is provided', () => {
    jest.resetModules();
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => undefined),
    }));
    const { Footer } = require('./Footer') as typeof import('./Footer');
    const { container } = render(<Footer />);
    expect(container.firstChild).toBeNull();
  });

  it('should render footer text when provided', () => {
    renderFooter({ footerText: 'My Company © 2025' });
    expect(screen.getByText('My Company © 2025')).toBeInTheDocument();
  });

  it('should render footer links when provided', () => {
    renderFooter({
      footerLinks: {
        Privacy: '/privacy',
        Terms: '/terms',
      },
    });
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('Terms')).toBeInTheDocument();
  });

  it('should render external footer links with proper attributes', () => {
    renderFooter({
      footerLinks: {
        GitHub: 'https://github.com/org',
      },
    });
    const link = screen.getByText('GitHub');
    expect(link).toHaveAttribute('href', 'https://github.com/org');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render internal footer links as Next.js Links', () => {
    renderFooter({
      footerLinks: {
        Privacy: '/privacy',
      },
    });
    const link = screen.getByText('Privacy');
    expect(link).toHaveAttribute('href', '/privacy');
  });

  it('should render primary URL link when provided', () => {
    renderFooter({ primaryUrl: 'https://example.com' });
    const link = screen.getByText('Visit Website');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should render footer with text, links, and primary URL', () => {
    renderFooter({
      footerText: 'My Company © 2025',
      primaryUrl: 'https://example.com',
      footerLinks: {
        Privacy: '/privacy',
        Terms: '/terms',
      },
    });
    expect(screen.getByText('My Company © 2025')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('Terms')).toBeInTheDocument();
    expect(screen.getByText('Visit Website')).toBeInTheDocument();
  });

  it('should have proper ARIA label for footer navigation', () => {
    renderFooter({
      footerLinks: {
        Privacy: '/privacy',
      },
    });
    const nav = screen.getByLabelText('Footer navigation');
    expect(nav).toBeInTheDocument();
  });

  it('should have proper focus styles for links', () => {
    renderFooter({
      footerLinks: {
        Privacy: '/privacy',
      },
    });
    const link = screen.getByText('Privacy');
    expect(link).toHaveClass('docs-footer-link');
  });
});

