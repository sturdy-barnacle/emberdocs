'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import FlexSearch from 'flexsearch';
import type { SearchResult } from '@/lib/types';

interface SearchData {
  documents: Record<string, any>;
  index?: any;
  metadata?: {
    buildTime: number;
    documentCount: number;
    indexedWords?: number;
  };
}

export function SearchPalette(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [flexIndex, setFlexIndex] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Load search index on mount and build FlexSearch index
  useEffect(() => {
    fetch('/search-index.json')
      .then((res) => res.json())
      .then((data) => {
        setSearchData(data);

        // Build FlexSearch index from documents
        if (data.documents) {
          try {
            const index = new FlexSearch.Document({
              document: {
                id: 'id',
                index: ['title', 'body', 'headings'],
                store: ['id', 'title', 'path', 'excerpt'],
              },
              tokenize: 'forward',
              resolution: 9,
              context: true,
            });

            // Add all documents to the index
            Object.values(data.documents).forEach((doc: any) => {
              index.add({
                id: doc.id,
                title: doc.title,
                body: doc.body,
                headings: (doc.headings || []).join(' '),
                path: doc.path,
                excerpt: doc.excerpt || '',
              });
            });

            setFlexIndex(index);
            console.log(`FlexSearch index built with ${Object.keys(data.documents).length} documents`);
          } catch (error) {
            console.error('Failed to build FlexSearch index:', error);
          }
        }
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

  // FlexSearch implementation with fallback
  useEffect(() => {
    if (!searchData || !query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const performSearch = async () => {
      const startTime = performance.now();

      // Use FlexSearch if available, otherwise fallback to simple search
      if (flexIndex) {
        try {
          const searchResults = flexIndex.search(query, {
            limit: 20,
            enrich: true,
          });

          // FlexSearch returns results grouped by field, combine and deduplicate
          const resultMap = new Map<string, { doc: any; score: number }>();

          searchResults.forEach((fieldResult: any) => {
            if (fieldResult.result) {
              fieldResult.result.forEach((item: any) => {
                const docId = item.id;
                const fieldName = fieldResult.field;

                // Calculate score based on which field matched
                let fieldScore = 1;
                if (fieldName === 'title') fieldScore = 3; // Title matches most important
                else if (fieldName === 'headings') fieldScore = 2; // Headings second
                else if (fieldName === 'body') fieldScore = 1; // Body third

                const existing = resultMap.get(docId);
                if (existing) {
                  // Combine scores if document matched multiple fields
                  existing.score += fieldScore;
                } else {
                  resultMap.set(docId, { doc: item.doc, score: fieldScore });
                }
              });
            }
          });

          // Convert to SearchResult format and sort by score
          const matched: SearchResult[] = Array.from(resultMap.entries())
            .map(([id, { doc, score }]) => {
              const document = searchData.documents[id];
              return {
                id,
                title: doc.title || document?.title || 'Untitled',
                path: doc.path || document?.path || '',
                excerpt: doc.excerpt || document?.excerpt || '',
                score,
              };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);

          const endTime = performance.now();
          console.log(`FlexSearch query took ${(endTime - startTime).toFixed(2)}ms`);

          setResults(matched);
          setSelectedIndex(0);
        } catch (error) {
          console.error('FlexSearch query failed:', error);
          fallbackSearch();
        }
      } else {
        fallbackSearch();
      }
    };

    const fallbackSearch = () => {
      const queryLower = query.toLowerCase();
      const matched: SearchResult[] = [];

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

      matched.sort((a, b) => b.score - a.score);
      setResults(matched.slice(0, 10));
      setSelectedIndex(0);
    };

    performSearch();
  }, [query, searchData, flexIndex]);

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
