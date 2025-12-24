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
    const button = screen.getByRole('button');

    // Initially dark mode
    expect(document.documentElement.getAttribute('data-theme')).not.toBe('light');

    // Click to toggle to light mode
    fireEvent.click(button);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    // Click to toggle back to dark mode
    fireEvent.click(button);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).not.toBe('light');
    });
  });

  it('should persist theme preference to localStorage', async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(localStorage.getItem('theme')).toBe('light');
    });

    fireEvent.click(button);

    await waitFor(() => {
      expect(localStorage.getItem('theme')).not.toBe('light');
    });
  });

  it('should render without crashing', () => {
    render(<ThemeToggle />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });
});
