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

interface SearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

const RECENT_SEARCHES_KEY = 'emberdocs-recent-searches';
const MAX_RECENT_SEARCHES = 5;

export function SearchPalette({ isOpen, onClose, onToggle }: SearchPaletteProps): JSX.Element {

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
    if (isOpen) {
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
  }, [isOpen]);

  // Keyboard shortcuts and focus management
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onToggle();
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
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
        onClose();
        setQuery('');
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, results, selectedIndex, router, onToggle, onClose]);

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

  if (!isOpen) {
    return <></>;
  }

  return (
    <div
      className="search-backdrop"
      onClick={() => onClose()}
      role="presentation"
    >
      <div
        ref={containerRef}
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
      >
        <div className="search-header">
          <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation..."
            className="search-input"
            aria-label="Search query"
            aria-describedby="search-help"
            aria-live="polite"
            aria-autocomplete="list"
            aria-controls={results.length > 0 ? 'search-results' : undefined}
          />
          <button type="button" onClick={() => onClose()} className="search-close" aria-label="Close search">
            ESC
          </button>
        </div>

        {!query && recentSearches.length > 0 && (
          <div className="recent-searches">
            <div className="recent-title">Recent Searches</div>
            <div className="recent-list">
              {recentSearches.map((recent, idx) => (
                <div
                  key={idx}
                  className="recent-item"
                >
                  <button
                    type="button"
                    onClick={() => {
                      router.push(recent.path as any);
                      onClose();
                    }}
                    className="recent-text"
                  >
                    <span className="recent-icon" aria-hidden="true">🕐</span>
                    <span>{recent.query}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = recentSearches.filter((_, i) => i !== idx);
                      setRecentSearches(updated);
                      try {
                        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
                      } catch (error) {
                        console.error('Failed to update recent searches:', error);
                      }
                    }}
                    className="recent-remove"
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
            className="search-results"
            role="listbox"
          >
            <div className="search-section">
              <div className="search-section-title">Pages</div>
              {results.map((result, idx) => (
                <button
                  key={result.id}
                  data-result-index={idx}
                  onClick={() => {
                    saveRecentSearch(query, result.path, result.title);
                    router.push(result.path as any);
                    onClose();
                    setQuery('');
                  }}
                  className={`search-result ${idx === selectedIndex ? 'active' : ''}`}
                  role="option"
                  aria-selected={idx === selectedIndex}
                >
                  <div className="result-icon" aria-hidden="true">📄</div>
                  <div className="result-content">
                    <div className="result-title">{result.title}</div>
                    <div className="result-breadcrumb">
                      {result.path.split('/').slice(2, -1).join(' → ') || 'Docs'}
                    </div>
                    <div className="result-snippet">{result.excerpt}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {query && results.length === 0 && (
          <div
            className="search-empty"
            role="status"
          >
            <div className="empty-icon" aria-hidden="true">🔍</div>
            <div className="empty-title">No results found</div>
            <div className="empty-text">Try searching with different keywords</div>
          </div>
        )}

        <div
          id="search-help"
          className="search-footer"
        >
          <div className="search-tips" aria-hidden="true">
            <div className="tip">
              <span className="result-kbd">↑↓</span>
              <span>Navigate</span>
            </div>
            <div className="tip">
              <span className="result-kbd">↵</span>
              <span>Select</span>
            </div>
            <div className="tip">
              <span className="result-kbd">ESC</span>
              <span>Close</span>
            </div>
          </div>
          <div className="search-branding" aria-hidden="true">
            <span>Search by</span>
            <span className="branding-badge">FlexSearch</span>
          </div>
        </div>
      </div>
    </div>
  );
}
