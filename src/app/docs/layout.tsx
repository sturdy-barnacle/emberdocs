'use client';

import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { SearchPalette } from '@/components/SearchPalette';
import './docs.css';

export default function DocsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const toggleSearch = useCallback(() => setSearchOpen((prev) => !prev), []);

  return (
    <>
      <Header onSearchClick={openSearch} />
      <div className="docs-layout">
        {children}
      </div>
      <SearchPalette 
        isOpen={searchOpen} 
        onClose={closeSearch} 
        onToggle={toggleSearch} 
      />
    </>
  );
}
