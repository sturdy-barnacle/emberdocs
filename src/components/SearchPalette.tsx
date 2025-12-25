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

interface RecentSearch {
  query: string;
  path: string;
  title: string;
  timestamp: number;
}

const RECENT_SEARCHES_KEY = 'emberdocs-recent-searches';
const MAX_RECENT_SEARCHES = 5;

export function SearchPalette(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [flexIndex, setFlexIndex] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setRecentSearches(parsed);
      }
    } catch (error) {
      console.error('Failed to load recent searches:', error);
    }
  }, []);

  // Save recent search to localStorage
  const saveRecentSearch = (searchQuery: string, path: string, title: string) => {
    if (!searchQuery.trim()) return;

    const newSearch: RecentSearch = {
      query: searchQuery,
      path,
      title,
      timestamp: Date.now(),
    };

    const updated = [
      newSearch,
      ...recentSearches.filter((s) => s.path !== path),
    ].slice(0, MAX_RECENT_SEARCHES);

    setRecentSearches(updated);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save recent search:', error);
    }
  };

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
        const result = results[selectedIndex];
        saveRecentSearch(query, result.path, result.title);
        router.push(result.path as any);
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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[120px] px-5"
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <div
        ref={containerRef}
        className="bg-[var(--surface)] rounded-[12px] w-full max-w-[640px] shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-[var(--border)] overflow-hidden animate-[slideIn_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
      >
        <style jsx>{`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-center gap-3">
          <svg
            className="w-5 h-5 text-[var(--text-tertiary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="flex-1 bg-transparent text-base text-[var(--text)] outline-none placeholder:text-[var(--text-tertiary)] font-sans"
            aria-label="Search query"
            aria-describedby="search-help"
            aria-live="polite"
            aria-autocomplete="list"
            aria-controls={results.length > 0 ? 'search-results' : undefined}
          />
          <button
            onClick={() => setOpen(false)}
            className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)] font-code hover:bg-[var(--surface-hover)] transition-colors"
          >
            ESC
          </button>
        </div>

        {!query && recentSearches.length > 0 && (
          <div className="p-5">
            <h3 className="text-xs font-semibold text-[var(--text-tertiary)] mb-3">
              Recent Searches
            </h3>
            <div className="space-y-2">
              {recentSearches.map((recent, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-3 py-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-[6px] hover:border-[var(--purple)] hover:bg-[var(--surface)] transition-all group"
                >
                  <button
                    onClick={() => {
                      router.push(recent.path as any);
                      setOpen(false);
                    }}
                    className="flex items-center gap-2 text-sm text-[var(--text-secondary)] flex-1"
                  >
                    <span className="text-[var(--text-tertiary)]">🕐</span>
                    <span>{recent.query}</span>
                  </button>
                  <button
                    onClick={() => {
                      const updated = recentSearches.filter((_, i) => i !== idx);
                      setRecentSearches(updated);
                      try {
                        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
                      } catch (error) {
                        console.error('Failed to update recent searches:', error);
                      }
                    }}
                    className="p-1 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 hover:text-[var(--text)] transition-all"
                    aria-label="Remove recent search"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div
            id="search-results"
            className="max-h-[400px] overflow-y-auto"
            role="listbox"
          >
            <div className="py-3">
              <div className="text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider px-5 py-2">
                Pages
              </div>
              {results.map((result, idx) => (
                <button
                  key={result.id}
                  data-result-index={idx}
                  onClick={() => {
                    saveRecentSearch(query, result.path, result.title);
                    router.push(result.path as any);
                    setOpen(false);
                    setQuery('');
                  }}
                  className={`
                    w-full text-left px-5 py-3 flex items-start gap-3 transition-colors
                    ${idx === selectedIndex
                      ? 'bg-[var(--surface-hover)] border-l-2 border-[var(--purple)]'
                      : 'hover:bg-[var(--surface-hover)]'
                    }
                  `}
                  role="option"
                  aria-selected={idx === selectedIndex}
                >
                  <div className="w-9 h-9 bg-[rgba(139,92,246,0.15)] rounded-[6px] flex items-center justify-center flex-shrink-0 text-lg">
                    📄
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-[var(--text)]">
                        {result.title}
                      </h4>
                    </div>
                    <div className="text-xs text-[var(--text-tertiary)] mb-1">
                      {result.path.split('/').slice(2, -1).join(' › ') || 'Docs'}
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-[1.5] line-clamp-2">
                      {result.excerpt}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {query && results.length === 0 && (
          <div
            id="search-results"
            className="px-5 py-15 text-center text-[var(--text-tertiary)]"
            role="status"
          >
            No results found for &quot;{query}&quot;
          </div>
        )}

        <div
          id="search-help"
          className="px-5 py-3 bg-black/20 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-tertiary)]"
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="px-[6px] py-[2px] bg-[var(--bg)] border border-[var(--border)] rounded text-[11px] font-code">↑</kbd>
              <kbd className="px-[6px] py-[2px] bg-[var(--bg)] border border-[var(--border)] rounded text-[11px] font-code">↓</kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-[6px] py-[2px] bg-[var(--bg)] border border-[var(--border)] rounded text-[11px] font-code">↵</kbd>
              <span>Select</span>
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <kbd className="px-[6px] py-[2px] bg-[var(--bg)] border border-[var(--border)] rounded text-[11px] font-code">ESC</kbd>
            <span>Close</span>
          </span>
        </div>
      </div>
    </div>
  );
}
