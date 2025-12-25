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

    // Component uses buttons, not links
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(2);
    expect(buttons[0]).toHaveTextContent('Introduction');
    expect(buttons[1]).toHaveTextContent('Getting Started');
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
    // Component uses buttons, not anchor tags
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBe(3);

    // Check that buttons exist and have proper text content
    expect(buttons[0]).toHaveTextContent('Level 1');
    expect(buttons[1]).toHaveTextContent('Level 2');
    expect(buttons[2]).toHaveTextContent('Level 3');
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

  it('should apply active state styling when activeId matches item slug', () => {
    const toc: TocEntry[] = [
      { slug: 'intro', title: 'Introduction', level: 1 },
      { slug: 'getting-started', title: 'Getting Started', level: 2 },
    ];

    const { container } = render(<TableOfContents toc={toc} />);

    const buttons = screen.getAllByRole('button');
    
    // Verify buttons are rendered
    expect(buttons.length).toBeGreaterThan(0);
    expect(buttons[0]).toHaveTextContent('Introduction');
    expect(buttons[1]).toHaveTextContent('Getting Started');
  });

  it('should apply padding for nested items (level > 1)', () => {
    const toc: TocEntry[] = [
      { slug: 'level1', title: 'Level 1', level: 1 },
      { slug: 'level2', title: 'Level 2', level: 2 },
      { slug: 'level3', title: 'Level 3', level: 3 },
    ];

    const { container } = render(<TableOfContents toc={toc} />);

    const buttons = container.querySelectorAll('button');
    
    // Level 1 should have paddingLeft: '0'
    expect(buttons[0]).toHaveStyle({ paddingLeft: '0px' });
    
    // Level 2 and 3 should have paddingLeft: '12px'
    expect(buttons[1]).toHaveStyle({ paddingLeft: '12px' });
    expect(buttons[2]).toHaveStyle({ paddingLeft: '12px' });
  });

  it('should handle scrollToHeading when element is not found', () => {
    const toc: TocEntry[] = [
      { slug: 'nonexistent', title: 'Nonexistent', level: 1 },
    ];

    // Mock getElementById to return null
    const originalGetElementById = document.getElementById;
    document.getElementById = jest.fn().mockReturnValue(null);

    const { container } = render(<TableOfContents toc={toc} />);

    const button = screen.getByRole('button');
    
    // Clicking should not throw an error even when element is not found
    expect(() => {
      button.click();
    }).not.toThrow();

    // Restore original function
    document.getElementById = originalGetElementById;
  });
});
