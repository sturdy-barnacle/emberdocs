import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/types';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps): JSX.Element | null {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="docs-breadcrumbs">
      {items.map((item, idx) => (
        <div key={item.href} className="flex items-center gap-2">
          {idx > 0 && <span className="breadcrumb-separator">→</span>}
          {idx === items.length - 1 ? (
            <span>{item.label}</span>
          ) : (
            <Link
              href={item.href as any}
              className="breadcrumb-link"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
