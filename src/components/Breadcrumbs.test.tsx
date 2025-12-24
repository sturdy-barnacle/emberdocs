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
    expect(links[0]).toHaveAttribute('href', '/docs');
    expect(links[1]).toHaveAttribute('href', '/docs/guide');
  });

  it('should display separator between items', () => {
    const items: BreadcrumbItem[] = [
      { href: '/docs', label: 'Docs' },
      { href: '/docs/guide', label: 'Guide' },
    ];

    const { container } = render(<Breadcrumbs items={items} />);

    // Check that separator text exists
    expect(container.textContent).toContain('/');
  });

  it('should handle empty items gracefully', () => {
    const items: BreadcrumbItem[] = [];

    const { container } = render(<Breadcrumbs items={items} />);

    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render single breadcrumb', () => {
    const items: BreadcrumbItem[] = [{ href: '/docs', label: 'Docs' }];

    render(<Breadcrumbs items={items} />);

    expect(screen.getByText('Docs')).toBeInTheDocument();
  });
});
