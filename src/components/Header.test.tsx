import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { Header } from './Header';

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

jest.mock('next/image', () => {
  return ({ src, alt }: { src: string; alt: string }) => {
    return <img src={src} alt={alt} />;
  };
});

// Mock config
jest.mock('@/lib/config', () => ({
  EMBERDOCS_BASE_ROUTE: '/docs',
  EMBERDOCS_PRODUCT_NAME: 'EmberDocs',
  EMBERDOCS_LOGO_PATH: undefined,
  getHeaderLinks: jest.fn(() => undefined),
}));

describe('Header', () => {
  beforeEach(() => {
    // Reset body overflow
    document.body.style.overflow = '';
  });

  it('should render header with logo and product name', () => {
    render(<Header />);
    expect(screen.getByText('EmberDocs')).toBeInTheDocument();
  });

  it('should render desktop navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Docs')).toBeInTheDocument();
    expect(screen.getByText('Features')).toBeInTheDocument();
    expect(screen.getByText('GitHub')).toBeInTheDocument();
  });

  it('should render mobile menu toggle button', () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    expect(toggleButton).toBeInTheDocument();
  });

  it('should open mobile menu when toggle is clicked', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
      expect(screen.getByText('Menu')).toBeInTheDocument();
    });
  });

  it('should close mobile menu when close button is clicked', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    });

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    const closeButton = within(mobileNav).getByRole('button', { name: 'Close menu' });
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
    });
  });

  it('should close mobile menu when backdrop is clicked', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    });

    const backdrop = document.querySelector('.mobile-menu-backdrop');
    expect(backdrop).toBeInTheDocument();
    
    if (backdrop) {
      fireEvent.click(backdrop);
    }

    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
    });
  });

  it('should close mobile menu on Escape key', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
    });
  });

  it('should prevent body scroll when mobile menu is open', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });
  });

  it('should restore body scroll when mobile menu is closed', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    const closeButton = within(mobileNav).getByRole('button', { name: 'Close menu' });
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('');
    });
  });

  it('should have proper ARIA attributes', () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(toggleButton).toHaveAttribute('aria-label', 'Open menu');
  });

  it('should update ARIA attributes when menu opens', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      expect(toggleButton).toHaveAttribute('aria-label', 'Close menu');
    });
  });

  it('should render search trigger when showSearch is true', () => {
    render(<Header showSearch={true} />);
    expect(screen.getByText('Search...')).toBeInTheDocument();
  });

  it('should not render search trigger when showSearch is false', () => {
    render(<Header showSearch={false} />);
    expect(screen.queryByText('Search...')).not.toBeInTheDocument();
  });

  it('should close mobile menu when navigation link is clicked', async () => {
    render(<Header />);
    const toggleButton = screen.getByLabelText('Open menu');
    
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    });

    const docsLink = screen.getAllByText('Docs')[0];
    fireEvent.click(docsLink);

    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
    });
  });
});

