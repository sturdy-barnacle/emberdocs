import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/types';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps): JSX.Element | null {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm mb-6">
      {items.map((item, idx) => (
        <div key={item.href} className="flex items-center gap-2">
          {idx > 0 && <span className="text-[var(--muted)]">/</span>}
          {idx === items.length - 1 ? (
            <span className="font-medium text-[var(--text)]">{item.label}</span>
          ) : (
            <Link
              href={item.href as any}
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
