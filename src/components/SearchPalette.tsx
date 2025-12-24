'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SearchResult } from '@/lib/types';

interface SearchData {
  documents: Record<string, any>;
}

export function SearchPalette(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Load search index on mount
  useEffect(() => {
    fetch('/search-index.json')
      .then((res) => res.json())
      .then((data) => {
        setSearchData(data);
      })
      .catch((err) => console.error('Failed to load search index:', err));
  }, []);

  // Focus management: trap focus in modal and restore on close
  useEffect(() => {
    if (open) {
      // Store current active element to restore focus on close
      previousActiveElement.current = document.activeElement as HTMLElement;
      // Focus search input
      setTimeout(() => inputRef.current?.focus(), 0);
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Restore body scroll
      document.body.style.overflow = 'auto';
      // Restore previous focus
      if (previousActiveElement.current?.focus) {
        previousActiveElement.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [open]);

  // Keyboard shortcuts and focus management
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }

      if (!open) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        setQuery('');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, Math.max(results.length - 1, 0)));
        // Scroll selected item into view
        setTimeout(() => {
          const selectedButton = containerRef.current?.querySelector(`[data-result-index="${selectedIndex}"]`);
          selectedButton?.scrollIntoView({ block: 'nearest' });
        }, 0);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
        // Scroll selected item into view
        setTimeout(() => {
          const selectedButton = containerRef.current?.querySelector(`[data-result-index="${selectedIndex}"]`);
          selectedButton?.scrollIntoView({ block: 'nearest' });
        }, 0);
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        router.push(results[selectedIndex].path as any);
        setOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, selectedIndex, router]);

  // Simple search implementation (client-side text matching)
  useEffect(() => {
    if (!searchData || !query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const queryLower = query.toLowerCase();
    const matched: SearchResult[] = [];

    // Search through documents
    Object.entries(searchData.documents).forEach(([, doc]: [string, any]) => {
      const title = (doc.title || '').toLowerCase();
      const body = (doc.body || '').toLowerCase();
      const titleMatch = title.includes(queryLower);
      const bodyMatch = body.includes(queryLower);

      if (titleMatch || bodyMatch) {
        const titleIndex = title.indexOf(queryLower);
        const score = titleMatch ? 1.5 : 1.0;
        const startIndex = Math.max(0, titleIndex - 50);
        const excerpt = (doc.body || '').substring(startIndex, startIndex + 150).trim();

        matched.push({
          id: doc.id || doc.path,
          title: doc.title,
          path: doc.path,
          excerpt: excerpt || (doc.body || '').substring(0, 150),
          score,
        });
      }
    });

    // Sort by relevance
    matched.sort((a, b) => b.score - a.score);
    setResults(matched.slice(0, 10));
    setSelectedIndex(0);
  }, [query, searchData]);

  if (!open) return <></>;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20 px-4"
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <div
        ref={containerRef}
        className="bg-[var(--bg)] rounded-lg w-full max-w-2xl shadow-2xl border border-[var(--border)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
      >
        <div className="p-4 border-b border-[var(--border)]">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation..."
            className="w-full bg-transparent text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
            aria-label="Search query"
            aria-describedby="search-help"
            aria-live="polite"
            aria-autocomplete="list"
            aria-controls={results.length > 0 ? 'search-results' : undefined}
          />
        </div>

        {results.length > 0 && (
          <div
            id="search-results"
            className="max-h-96 overflow-y-auto"
            role="listbox"
          >
            {results.map((result, idx) => (
              <button
                key={result.id}
                data-result-index={idx}
                onClick={() => {
                  router.push(result.path as any);
                  setOpen(false);
                  setQuery('');
                }}
                className={`
                  w-full text-left p-4 border-b border-[var(--border)] last:border-b-0
                  hover:bg-[var(--surface)] transition-colors
                  ${idx === selectedIndex ? 'bg-[var(--surface)]' : ''}
                `}
                role="option"
                aria-selected={idx === selectedIndex}
              >
                <h4 className="font-medium text-[var(--text)] mb-1">{result.title}</h4>
                <p className="text-sm text-[var(--muted)] line-clamp-2">{result.excerpt}</p>
              </button>
            ))}
          </div>
        )}

        {query && results.length === 0 && (
          <div
            id="search-results"
            className="p-8 text-center text-[var(--muted)]"
            role="status"
          >
            No results found for &quot;{query}&quot;
          </div>
        )}

        <div
          id="search-help"
          className="p-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]"
        >
          <div className="flex items-center gap-4">
            <span>
              <kbd className="px-2 py-1 bg-[var(--surface)] rounded">↑</kbd>{' '}
              <kbd className="px-2 py-1 bg-[var(--surface)] rounded">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="px-2 py-1 bg-[var(--surface)] rounded">Enter</kbd> Select
            </span>
          </div>
          <span>
            <kbd className="px-2 py-1 bg-[var(--surface)] rounded">Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
