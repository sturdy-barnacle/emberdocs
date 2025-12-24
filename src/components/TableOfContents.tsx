'use client';

import { useEffect, useState } from 'react';
import type { TocEntry } from '@/lib/types';

interface TableOfContentsProps {
  toc: TocEntry[];
}

export function TableOfContents({ toc }: TableOfContentsProps): JSX.Element {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    const headings = document.querySelectorAll('h1[id], h2[id], h3[id], h4[id]');
    headings.forEach((h) => observer.observe(h));

    return () => observer.disconnect();
  }, []);

  const scrollToHeading = (slug: string) => {
    const element = document.getElementById(slug);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-20" aria-label="Table of contents">
      <h4 className="text-sm font-semibold mb-4 text-[var(--text)]">On this page</h4>
      <ul className="space-y-2">
        {toc.map((item) => (
          <li key={item.slug}>
            <button
              onClick={() => scrollToHeading(item.slug)}
              className={`
                text-sm text-left w-full transition-colors
                ${activeId === item.slug ? 'text-[var(--accent)] font-medium' : 'text-[var(--muted)] hover:text-[var(--text)]'}
              `}
              style={{ paddingLeft: `${(item.level - 1) * 0.75}rem` }}
              aria-current={activeId === item.slug ? 'location' : undefined}
              title={item.title}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
