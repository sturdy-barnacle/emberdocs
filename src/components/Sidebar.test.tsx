import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { Sidebar } from './Sidebar';
import type { NavigationNode } from '@/lib/types';

// Mock Next.js components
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

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/docs'),
}));

// Mock config
jest.mock('@/lib/config', () => ({
  EMBERDOCS_BASE_ROUTE: '/docs',
}));

const mockItems: NavigationNode[] = [
  {
    id: 'index.md',
    title: 'Introduction',
    path: '/index',
    type: 'doc',
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    path: '/getting-started',
    type: 'folder',
    children: [
      {
        id: 'installation.md',
        title: 'Installation',
        path: '/getting-started/installation',
        type: 'doc',
      },
      {
        id: 'advanced',
        title: 'Advanced',
        path: '/getting-started/advanced',
        type: 'folder',
        children: [
          {
            id: 'performance.md',
            title: 'Performance',
            path: '/getting-started/advanced/performance',
            type: 'doc',
          },
        ],
      },
    ],
  },
];

describe('Sidebar', () => {
  beforeEach(() => {
    // Reset body overflow
    document.body.style.overflow = '';
  });

  it('should render sidebar with navigation items', () => {
    render(<Sidebar items={mockItems} />);
    expect(screen.getByText('Introduction')).toBeInTheDocument();
    expect(screen.getByText('Getting Started')).toBeInTheDocument();
  });

  it('should render mobile menu toggle button', () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    expect(toggleButton).toBeInTheDocument();
  });

  it('should open mobile sidebar when toggle is clicked', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      const sidebar = document.querySelector('.docs-sidebar.mobile-open');
      expect(sidebar).toBeInTheDocument();
    });
  });

  it('should close mobile sidebar when close button is clicked', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.querySelector('.docs-sidebar.mobile-open')).toBeInTheDocument();
    });

    const sidebar = screen.getByRole('complementary');
    const closeButton = within(sidebar).getByLabelText('Close navigation');
    fireEvent.click(closeButton);

    await waitFor(() => {
      const sidebar = document.querySelector('.docs-sidebar.mobile-open');
      expect(sidebar).not.toBeInTheDocument();
    });
  });

  it('should close mobile sidebar when backdrop is clicked', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.querySelector('.sidebar-mobile-backdrop')).toBeInTheDocument();
    });

    const backdrop = document.querySelector('.sidebar-mobile-backdrop');
    expect(backdrop).toBeInTheDocument();
    
    if (backdrop) {
      fireEvent.click(backdrop);
    }

    await waitFor(() => {
      const sidebar = document.querySelector('.docs-sidebar.mobile-open');
      expect(sidebar).not.toBeInTheDocument();
    });
  });

  it('should close mobile sidebar on Escape key', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.querySelector('.docs-sidebar.mobile-open')).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      const sidebar = document.querySelector('.docs-sidebar.mobile-open');
      expect(sidebar).not.toBeInTheDocument();
    });
  });

  it('should prevent body scroll when mobile sidebar is open', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });
  });

  it('should restore body scroll when mobile sidebar is closed', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });

    const sidebar = screen.getByRole('complementary');
    const closeButton = within(sidebar).getByLabelText('Close navigation');
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('');
    });
  });

  it('should have proper ARIA attributes', () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(toggleButton).toHaveAttribute('aria-label', 'Open navigation');
  });

  it('should update ARIA attributes when sidebar opens', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      expect(toggleButton).toHaveAttribute('aria-label', 'Close navigation');
    });
  });

  it('should close mobile sidebar when navigation link is clicked', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.querySelector('.docs-sidebar.mobile-open')).toBeInTheDocument();
    });

    const introLink = screen.getByText('Introduction');
    fireEvent.click(introLink);

    await waitFor(() => {
      const sidebar = document.querySelector('.docs-sidebar.mobile-open');
      expect(sidebar).not.toBeInTheDocument();
    });
  });

  it('should toggle folder expansion', () => {
    render(<Sidebar items={mockItems} />);
    const folderButton = screen.getByRole('button', { name: 'Advanced' });
    
    // Initially folder should be collapsed
    expect(screen.queryByText('Performance')).not.toBeInTheDocument();
    
    // Click to expand
    fireEvent.click(folderButton);
    expect(screen.getByText('Performance')).toBeInTheDocument();
    
    // Click to collapse
    fireEvent.click(folderButton);
    expect(screen.queryByText('Performance')).not.toBeInTheDocument();
  });

  it('should render mobile sidebar header with close button', async () => {
    render(<Sidebar items={mockItems} />);
    const toggleButton = screen.getByLabelText('Open navigation');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText('Navigation')).toBeInTheDocument();
      const sidebar = screen.getByRole('complementary');
      expect(within(sidebar).getByLabelText('Close navigation')).toBeInTheDocument();
    });
  });
});

