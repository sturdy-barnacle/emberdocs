'use client';

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps): JSX.Element {
  useEffect(() => {
    // Log to error reporting service
    console.error('[EmberDocs Error Boundary]', {
      message: error.message,
      stack: error.stack,
      digest: error.digest,
      timestamp: new Date().toISOString(),
    });
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg)]">
      <div className="max-w-md w-full">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-2">Something went wrong</h1>
          <p className="text-[var(--muted)] mb-6">
            An unexpected error occurred while rendering this page. Our team has been notified.
          </p>

          <details className="mb-6 text-sm">
            <summary className="cursor-pointer text-[var(--muted)] hover:text-[var(--text)] transition-colors">
              Error details
            </summary>
            <pre className="mt-3 p-3 bg-[var(--bg)] rounded border border-[var(--border)] text-[var(--muted)] overflow-x-auto text-xs">
              {error.message}
              {error.digest && `\nDigest: ${error.digest}`}
            </pre>
          </details>

          <div className="flex gap-3">
            <button
              onClick={reset}
              className="flex-1 px-4 py-2 rounded-lg bg-[var(--accent)] text-white font-medium hover:opacity-90 transition-opacity"
            >
              Try again
            </button>
            <a
              href="/"
              className="flex-1 px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text)] font-medium hover:bg-[var(--surface)] transition-colors text-center"
            >
              Go home
            </a>
          </div>
        </div>

        <p className="text-xs text-[var(--muted)] text-center mt-6">
          Error ID: {error.digest || 'unknown'}
        </p>
      </div>
    </div>
  );
}
