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
    <nav className="nav-footer">
      {prev ? (
        <Link
          href={`${EMBERDOCS_BASE_ROUTE}${prev.path}` as any}
          className="nav-card prev"
        >
          <div className="nav-card-label">
            ← Previous
          </div>
          <div className="nav-card-title">
            {prev.title}
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          href={`${EMBERDOCS_BASE_ROUTE}${next.path}` as any}
          className="nav-card next"
        >
          <div className="nav-card-label">
            Next →
          </div>
          <div className="nav-card-title">
            {next.title}
          </div>
        </Link>
      )}
    </nav>
  );
}
