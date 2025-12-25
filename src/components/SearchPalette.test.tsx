import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SearchPalette } from './SearchPalette';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('SearchPalette', () => {
  beforeEach(() => {
    // Mock fetch for search index
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            documents: {
              'doc-1': {
                id: 'doc-1',
                title: 'Getting Started',
                path: '/getting-started',
                body: 'This is the getting started guide',
              },
              'doc-2': {
                id: 'doc-2',
                title: 'Installation',
                path: '/installation',
                body: 'How to install the project',
              },
            },
          }),
      })
    ) as jest.Mock;

    // Mock scrollIntoView
    Element.prototype.scrollIntoView = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should not render when closed', () => {
    render(<SearchPalette />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('should open on Cmd+K', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('should open on Ctrl+K', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      ctrlKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('should close on Escape', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    fireEvent.keyDown(window, {
      key: 'Escape',
    });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('should search documents', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'getting' } });

    await waitFor(() => {
      expect(screen.getByText('Getting Started')).toBeInTheDocument();
    });
  });

  it('should navigate with arrow keys', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'getting' } });

    await waitFor(() => {
      expect(screen.getByText('Getting Started')).toBeInTheDocument();
    });

    // Navigate with arrow down
    fireEvent.keyDown(searchInput, {
      key: 'ArrowDown',
    });

    // Check that selection changed - wait for results to appear and selection to update
    await waitFor(() => {
      const resultButtons = screen.getAllByRole('option', { hidden: true });
      expect(resultButtons.length).toBeGreaterThan(0);
      // First result should be selected after arrow down
      const firstResult = resultButtons[0];
      expect(firstResult).toHaveAttribute('aria-selected', 'true');
    }, { timeout: 2000 });
  });

  it('should show no results message', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });

    await waitFor(() => {
      expect(screen.getByText(/No results found/i)).toBeInTheDocument();
    });
  });

  it('should have proper ARIA labels', async () => {
    render(<SearchPalette />);

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-label', 'Search documentation');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });
  });

  it('should prevent body scroll when open', async () => {
    render(<SearchPalette />);

    const initialOverflow = document.body.style.overflow;

    fireEvent.keyDown(window, {
      key: 'k',
      metaKey: true,
    });

    await waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });

    fireEvent.keyDown(window, {
      key: 'Escape',
    });

    await waitFor(() => {
      expect(document.body.style.overflow).not.toBe('hidden');
    });
  });
});
