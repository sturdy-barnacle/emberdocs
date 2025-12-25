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
    <nav className="sticky top-16 h-[calc(100vh-64px)] overflow-y-auto" style={{ padding: '48px 24px' }} aria-label="Table of contents">
      <div className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-3" style={{ letterSpacing: '0.05em' }}>
        On This Page
      </div>
      <ul className="list-none">
        {toc.map((item) => (
          <li key={item.slug} className="mb-2">
            <button
              onClick={() => scrollToHeading(item.slug)}
              className={`
                text-[13px] text-left w-full transition-colors
                ${activeId === item.slug
                  ? 'text-[var(--purple)] font-medium'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--purple)]'
                }
              `}
              style={{ 
                paddingLeft: item.level > 1 ? '12px' : '0',
                lineHeight: '1.4',
              }}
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
