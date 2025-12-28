'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EMBERDOCS_BASE_ROUTE, EMBERDOCS_PRODUCT_NAME, EMBERDOCS_LOGO_PATH, getHeaderLinks } from '@/lib/config';

interface HeaderProps {
  showSearch?: boolean;
  onSearchClick?: () => void;
}

export function Header({ showSearch = true, onSearchClick }: HeaderProps): JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const headerLinks = getHeaderLinks();
  const logoPath = EMBERDOCS_LOGO_PATH;
  const mobileMenuRef = useRef<HTMLElement>(null);
  const mobileMenuCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Close mobile menu on escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Focus the close button when menu opens
      setTimeout(() => {
        mobileMenuCloseRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
      // Return focus to toggle button when menu closes
      setTimeout(() => {
        mobileMenuToggleRef.current?.focus();
      }, 100);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSearchClick = () => {
    onSearchClick?.();
    setMobileMenuOpen(false);
  };

  // Default navigation links if not configured
  const defaultLinks = {
    'Docs': EMBERDOCS_BASE_ROUTE,
    'Features': '/#features',
    'GitHub': 'https://github.com/sturdy-barnacle/emberdocs',
  };

  const links = headerLinks || defaultLinks;

  const renderNavLinks = () => {
    return Object.entries(links).map(([label, url]) => {
      const isExternal = url.startsWith('http://') || url.startsWith('https://');
      if (isExternal) {
        return (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {label}
          </a>
        );
      }
      return (
        <Link
          key={label}
          href={url as any}
          className="nav-link"
          onClick={() => setMobileMenuOpen(false)}
        >
          {label}
        </Link>
      );
    });
  };

  return (
    <>
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
            {logoPath && mounted ? (
              <Image
                src={logoPath}
                alt={EMBERDOCS_PRODUCT_NAME}
                width={28}
                height={28}
                className="logo-image"
              />
            ) : (
              <div className="logo-mark"></div>
            )}
            {EMBERDOCS_PRODUCT_NAME}
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="header-nav" aria-label="Main navigation">
            {renderNavLinks()}
            {showSearch && (
              <button type="button" className="search-trigger" onClick={handleSearchClick}>
                <span>Search...</span>
                <kbd className="kbd">⌘K</kbd>
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            ref={mobileMenuToggleRef}
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer - Outside header to avoid stacking context issues */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
            tabIndex={-1}
          />
          <nav ref={mobileMenuRef} className="mobile-menu" aria-label="Mobile navigation">
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Menu</span>
              <button
                ref={mobileMenuCloseRef}
                className="mobile-menu-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="mobile-menu-content">
              {renderNavLinks()}
              {showSearch && (
                <button type="button" className="search-trigger mobile" onClick={handleSearchClick}>
                  <span>Search...</span>
                  <kbd className="kbd">⌘K</kbd>
                </button>
              )}
            </div>
          </nav>
        </>
      )}
    </>
  );
}

