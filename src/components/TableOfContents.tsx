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
    if (!element) return;

    // Get the element's position relative to the document
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    
    // Get the computed scroll-margin-top from the element (scroll-mt-20 = 80px)
    const scrollMargin = parseInt(
      window.getComputedStyle(element).scrollMarginTop || '80',
      10
    );
    
    // Account for sticky header (64px) - the scroll-margin should handle spacing
    // But we need to ensure the header doesn't cover the heading
    const headerHeight = 64;
    const offset = Math.max(scrollMargin, headerHeight + 16);
    
    // Scroll to the calculated position
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  };

  return (
    <aside className="toc">
      <div className="toc-title">On This Page</div>
      <nav aria-label="Table of contents">
        <ul className="toc-nav">
          {toc.map((item) => (
            <li key={item.slug}>
              <button
                onClick={() => scrollToHeading(item.slug)}
                className={`toc-link ${activeId === item.slug ? 'active' : ''} ${item.level === 2 ? 'level-2' : ''}`}
                aria-current={activeId === item.slug ? 'location' : undefined}
                title={item.title}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
