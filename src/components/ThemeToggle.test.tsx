import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeToggle } from './ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    // Clear localStorage
    localStorage.clear();
    // Reset document theme
    document.documentElement.removeAttribute('data-theme');
  });

  it('should render toggle button', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('should have aria-label for accessibility', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label');
  });

  it('should toggle dark/light mode', async () => {
    render(<ThemeToggle />);
    
    // Wait for component to mount and initialize
    await waitFor(() => {
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    const button = screen.getByRole('button');
    
    // Wait for initial theme to be set (defaults to light based on mock)
    await waitFor(() => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      expect(currentTheme).toBeTruthy();
    });

    const initialTheme = document.documentElement.getAttribute('data-theme');

    // Click to toggle
    fireEvent.click(button);

    await waitFor(() => {
      const newTheme = document.documentElement.getAttribute('data-theme');
      expect(newTheme).not.toBe(initialTheme);
    }, { timeout: 1000 });

    // Click to toggle back
    fireEvent.click(button);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe(initialTheme);
    }, { timeout: 1000 });
  });

  it('should persist theme preference to localStorage', async () => {
    render(<ThemeToggle />);
    
    // Wait for component to mount and initialize
    await waitFor(() => {
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      // Wait for theme to be set
      expect(document.documentElement.getAttribute('data-theme')).toBeTruthy();
    });

    const button = screen.getByRole('button');
    const initialTheme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark';
    const expectedNextTheme = initialTheme === 'light' ? 'dark' : 'light';

    // Click to toggle
    fireEvent.click(button);

    await waitFor(() => {
      expect(localStorage.getItem('theme')).toBe(expectedNextTheme);
      expect(document.documentElement.getAttribute('data-theme')).toBe(expectedNextTheme);
    }, { timeout: 1000 });

    // Click to toggle back
    fireEvent.click(button);

    await waitFor(() => {
      expect(localStorage.getItem('theme')).toBe(initialTheme);
      expect(document.documentElement.getAttribute('data-theme')).toBe(initialTheme);
    }, { timeout: 1000 });
  });

  it('should render without crashing', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('should use system preference when localStorage is empty', async () => {
    // Mock system preference to dark mode
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });

    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');

    render(<ThemeToggle />);

    // Wait for component to initialize
    await waitFor(() => {
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    // Should initialize to dark mode based on system preference
    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    }, { timeout: 1000 });
  });
});
