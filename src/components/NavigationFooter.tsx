import Link from 'next/link';
import type { NavDocument } from '@/lib/nav-helpers';

interface NavigationFooterProps {
  prev?: NavDocument;
  next?: NavDocument;
}

export function NavigationFooter({ prev, next }: NavigationFooterProps): JSX.Element {
  if (!prev && !next) {
    return <></>;
  }

  return (
    <nav className="mt-12 pt-8 border-t border-[var(--border)] flex gap-4">
      {prev && (
        <Link
          href={`/docs${prev.path}` as any}
          className="flex-1 group p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface)] transition-all"
        >
          <div className="text-xs font-medium text-[var(--muted)] group-hover:text-[var(--accent)] mb-1">
            ← Previous
          </div>
          <div className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)]">
            {prev.title}
          </div>
        </Link>
      )}

      {!prev && <div className="flex-1" />}

      {next && (
        <Link
          href={`/docs${next.path}` as any}
          className="flex-1 group p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface)] transition-all text-right"
        >
          <div className="text-xs font-medium text-[var(--muted)] group-hover:text-[var(--accent)] mb-1">
            Next →
          </div>
          <div className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)]">
            {next.title}
          </div>
        </Link>
      )}
    </nav>
  );
}
