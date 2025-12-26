'use client';

import Link from 'next/link';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';

interface HeaderProps {
  showSearch?: boolean;
}

export function Header({ showSearch = true }: HeaderProps): JSX.Element {
  const handleSearchClick = () => {
    // Trigger search palette (will be handled by SearchPalette component)
    const event = new KeyboardEvent('keydown', {
      key: 'k',
      metaKey: true,
      bubbles: true,
    });
    document.dispatchEvent(event);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link href="/" className="logo">
          <div className="logo-mark"></div>
          EmberDocs
        </Link>
        <nav className="header-nav">
          <Link href={EMBERDOCS_BASE_ROUTE as any} className="nav-link">
            Docs
          </Link>
          <a href="/#features" className="nav-link">
            Examples
          </a>
          <a
            href="https://github.com/sturdy-barnacle/emberdocs"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            GitHub
          </a>
          {showSearch && (
            <button className="search-trigger" onClick={handleSearchClick}>
              <span>Search...</span>
              <kbd className="kbd">⌘K</kbd>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
