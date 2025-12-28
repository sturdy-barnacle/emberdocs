import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

// Mock Next.js Link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock config
jest.mock('@/lib/config', () => ({
  EMBERDOCS_FOOTER_TEXT: undefined,
  EMBERDOCS_PRIMARY_URL: undefined,
  getFooterLinks: jest.fn(() => undefined),
}));

describe('Footer', () => {
  it('should return null when no content is provided', () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toBeNull();
  });

  it('should render footer text when provided', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: 'My Company © 2025',
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => undefined),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    expect(screen.getByText('My Company © 2025')).toBeInTheDocument();
  });

  it('should render footer links when provided', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => ({
        'Privacy': '/privacy',
        'Terms': '/terms',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('Terms')).toBeInTheDocument();
  });

  it('should render external footer links with proper attributes', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => ({
        'GitHub': 'https://github.com/org',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    const link = screen.getByText('GitHub');
    expect(link).toHaveAttribute('href', 'https://github.com/org');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render internal footer links as Next.js Links', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => ({
        'Privacy': '/privacy',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    const link = screen.getByText('Privacy');
    expect(link).toHaveAttribute('href', '/privacy');
  });

  it('should render primary URL link when provided', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: 'https://example.com',
      getFooterLinks: jest.fn(() => undefined),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    const link = screen.getByText('Visit Website');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should render footer with text, links, and primary URL', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: 'My Company © 2025',
      EMBERDOCS_PRIMARY_URL: 'https://example.com',
      getFooterLinks: jest.fn(() => ({
        'Privacy': '/privacy',
        'Terms': '/terms',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    expect(screen.getByText('My Company © 2025')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
    expect(screen.getByText('Terms')).toBeInTheDocument();
    expect(screen.getByText('Visit Website')).toBeInTheDocument();
  });

  it('should have proper ARIA label for footer navigation', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => ({
        'Privacy': '/privacy',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    const nav = screen.getByLabelText('Footer navigation');
    expect(nav).toBeInTheDocument();
  });

  it('should have proper focus styles for links', () => {
    jest.doMock('@/lib/config', () => ({
      EMBERDOCS_FOOTER_TEXT: undefined,
      EMBERDOCS_PRIMARY_URL: undefined,
      getFooterLinks: jest.fn(() => ({
        'Privacy': '/privacy',
      })),
    }));

    const FooterComponent = require('./Footer').Footer;
    render(<FooterComponent />);
    const link = screen.getByText('Privacy');
    expect(link).toHaveClass('docs-footer-link');
  });
});

