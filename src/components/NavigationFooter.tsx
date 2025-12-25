import Link from 'next/link';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';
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
    <nav className="mt-16 pt-8 border-t border-[var(--border)] grid grid-cols-2 gap-4">
      {prev ? (
        <Link
          href={`${EMBERDOCS_BASE_ROUTE}${prev.path}` as any}
          className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--purple)] hover:bg-[var(--surface-hover)] transition-all no-underline"
          style={{ padding: '20px' }}
        >
          <div className="text-xs font-medium text-[var(--text-tertiary)] mb-1">
            ← Previous
          </div>
          <div className="text-base font-semibold text-[var(--text)]">
            {prev.title}
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          href={`${EMBERDOCS_BASE_ROUTE}${next.path}` as any}
          className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--purple)] hover:bg-[var(--surface-hover)] transition-all text-right no-underline"
          style={{ padding: '20px' }}
        >
          <div className="text-xs font-medium text-[var(--text-tertiary)] mb-1">
            Next →
          </div>
          <div className="text-base font-semibold text-[var(--text)]">
            {next.title}
          </div>
        </Link>
      )}
    </nav>
  );
}
