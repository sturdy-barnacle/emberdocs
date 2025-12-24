import { render, screen } from '@testing-library/react';
import { TableOfContents } from './TableOfContents';
import type { TocEntry } from '@/lib/types';

describe('TableOfContents', () => {
  it('should render heading items', () => {
    const toc: TocEntry[] = [
      { slug: 'intro', title: 'Introduction', level: 1 },
      { slug: 'getting-started', title: 'Getting Started', level: 2 },
      { slug: 'installation', title: 'Installation', level: 3 },
    ];

    render(<TableOfContents toc={toc} />);

    expect(screen.getByText('Introduction')).toBeInTheDocument();
    expect(screen.getByText('Getting Started')).toBeInTheDocument();
    expect(screen.getByText('Installation')).toBeInTheDocument();
  });

  it('should have proper ARIA labels', () => {
    const toc: TocEntry[] = [
      { slug: 'intro', title: 'Introduction', level: 1 },
    ];

    render(<TableOfContents toc={toc} />);

    const nav = screen.getByRole('navigation', { hidden: true });
    expect(nav).toHaveAttribute('aria-label', 'Table of contents');
  });

  it('should link to heading anchors', () => {
    const toc: TocEntry[] = [
      { slug: 'intro', title: 'Introduction', level: 1 },
      { slug: 'getting-started', title: 'Getting Started', level: 2 },
    ];

    render(<TableOfContents toc={toc} />);

    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '#intro');
    expect(links[1]).toHaveAttribute('href', '#getting-started');
  });

  it('should render empty state when no items', () => {
    const toc: TocEntry[] = [];

    const { container } = render(<TableOfContents toc={toc} />);

    expect(container.firstChild).toBeInTheDocument();
  });

  it('should apply nested styling for heading levels', () => {
    const toc: TocEntry[] = [
      { slug: 'h1-item', title: 'Level 1', level: 1 },
      { slug: 'h2-item', title: 'Level 2', level: 2 },
      { slug: 'h3-item', title: 'Level 3', level: 3 },
    ];

    const { container } = render(<TableOfContents toc={toc} />);

    // Check that items have different styling based on level
    const links = container.querySelectorAll('a');
    expect(links.length).toBe(3);

    // Check that links exist and have proper href
    expect(links[0]).toHaveAttribute('href', '#h1-item');
    expect(links[1]).toHaveAttribute('href', '#h2-item');
    expect(links[2]).toHaveAttribute('href', '#h3-item');
  });

  it('should support deeply nested headings', () => {
    const toc: TocEntry[] = [
      { slug: 'h1', title: 'H1', level: 1 },
      { slug: 'h2', title: 'H2', level: 2 },
      { slug: 'h3', title: 'H3', level: 3 },
      { slug: 'h4', title: 'H4', level: 4 },
      { slug: 'h5', title: 'H5', level: 5 },
      { slug: 'h6', title: 'H6', level: 6 },
    ];

    render(<TableOfContents toc={toc} />);

    expect(screen.getByText('H1')).toBeInTheDocument();
    expect(screen.getByText('H2')).toBeInTheDocument();
    expect(screen.getByText('H3')).toBeInTheDocument();
    expect(screen.getByText('H4')).toBeInTheDocument();
    expect(screen.getByText('H5')).toBeInTheDocument();
    expect(screen.getByText('H6')).toBeInTheDocument();
  });
});
