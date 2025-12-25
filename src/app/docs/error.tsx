'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DocError({ error, reset }: ErrorProps): JSX.Element {
  useEffect(() => {
    console.error('[EmberDocs Docs Error]', {
      message: error.message,
      stack: error.stack,
      digest: error.digest,
      timestamp: new Date().toISOString(),
      location: EMBERDOCS_BASE_ROUTE,
    });
  }, [error]);

  const isNotFound = error.message?.includes('ENOENT') || error.message?.includes('not found');

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8">
        <h1 className="text-3xl font-bold text-[var(--text)] mb-4">
          {isNotFound ? 'Document not found' : 'Error loading document'}
        </h1>

        <p className="text-[var(--muted)] mb-6">
          {isNotFound
            ? "The document you're looking for doesn't exist or has been moved."
            : 'An error occurred while loading this document. Please try again or return to the home page.'}
        </p>

        {!isNotFound && (
          <details className="mb-6 text-sm">
            <summary className="cursor-pointer text-[var(--muted)] hover:text-[var(--text)] transition-colors">
              Error details
            </summary>
            <pre className="mt-3 p-3 bg-[var(--bg)] rounded border border-[var(--border)] text-[var(--muted)] overflow-x-auto text-xs">
              {error.message}
              {error.digest && `\nDigest: ${error.digest}`}
            </pre>
          </details>
        )}

        <div className="flex gap-3">
          {!isNotFound && (
            <button
              onClick={reset}
              className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white font-medium hover:opacity-90 transition-opacity"
            >
              Try again
            </button>
          )}
          <Link
            href="/"
            className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text)] font-medium hover:bg-[var(--surface)] transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
