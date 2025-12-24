'use client';

import { ThemeToggle } from './ThemeToggle';
import { VersionSwitcher } from './VersionSwitcher';
import type { Version } from '@/lib/types';

interface HeaderProps {
  versions?: Version[];
  currentVersion?: string;
}

export function Header({ versions = [], currentVersion }: HeaderProps): JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-[var(--accent)]">EmberDocs</h1>
          {versions.length > 0 && <VersionSwitcher versions={versions} currentVersion={currentVersion} />}
        </div>
        <div className="flex items-center gap-4">
          <button
            className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            onClick={() => {
              const event = new KeyboardEvent('keydown', {
                key: 'k',
                metaKey: true,
              } as KeyboardEventInit);
              window.dispatchEvent(event);
            }}
          >
            Search{' '}
            <kbd className="ml-2 px-2 py-1 bg-[var(--surface)] rounded text-xs inline-block">
              ⌘K
            </kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
