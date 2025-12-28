import { render, screen } from '@testing-library/react';
import { Breadcrumbs } from './Breadcrumbs';
import type { BreadcrumbItem } from '@/lib/types';

describe('Breadcrumbs', () => {
  it('should render breadcrumb items', () => {
    const items: BreadcrumbItem[] = [
      { href: '/docs', label: 'Docs' },
      { href: '/docs/guide', label: 'Guide' },
      { href: '/docs/guide/getting-started', label: 'Getting Started' },
    ];

    render(<Breadcrumbs items={items} />);

    expect(screen.getByText('Docs')).toBeInTheDocument();
    expect(screen.getByText('Guide')).toBeInTheDocument();
    expect(screen.getByText('Getting Started')).toBeInTheDocument();
  });

  it('should have proper ARIA label', () => {
    const items: BreadcrumbItem[] = [
      { href: '/docs', label: 'Docs' },
      { href: '/docs/guide', label: 'Guide' },
    ];

    render(<Breadcrumbs items={items} />);

    const nav = screen.getByRole('navigation', { hidden: true });
    expect(nav).toHaveAttribute('aria-label', 'Breadcrumb');
  });

  it('should render links with correct hrefs', () => {
    const items: BreadcrumbItem[] = [
      { href: '/docs', label: 'Docs' },
      { href: '/docs/guide', label: 'Guide' },
    ];

    render(<Breadcrumbs items={items} />);

    const links = screen.getAllByRole('link');
    // Only non-last items are links, last item is a span
    expect(links.length).toBeGreaterThan(0);
    if (links.length > 0) {
      expect(links[0]).toHaveAttribute('href', '/docs');
    }
  });

  it('should display separator between items', () => {
    const items: BreadcrumbItem[] = [
      { href: '/docs', label: 'Docs' },
      { href: '/docs/guide', label: 'Guide' },
    ];

    const { container } = render(<Breadcrumbs items={items} />);

    // Check that separator text exists (using arrow separator)
    expect(container.textContent).toContain('→');
  });

  it('should handle empty items gracefully', () => {
    const items: BreadcrumbItem[] = [];

    const { container } = render(<Breadcrumbs items={items} />);

    // Component returns null for empty items
    expect(container.firstChild).toBeNull();
  });

  it('should render single breadcrumb', () => {
    const items: BreadcrumbItem[] = [{ href: '/docs', label: 'Docs' }];

    render(<Breadcrumbs items={items} />);

    expect(screen.getByText('Docs')).toBeInTheDocument();
  });
});
