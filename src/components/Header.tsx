'use client';

import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { VersionSwitcher } from './VersionSwitcher';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';
import type { Version } from '@/lib/types';

interface HeaderProps {
  versions?: Version[];
  currentVersion?: string;
}

export function Header({ versions = [], currentVersion }: HeaderProps): JSX.Element {
  return (
    <header className="sticky top-0 z-100 border-b border-[var(--border)] bg-[rgba(15,23,42,0.8)] backdrop-blur-[10px] py-6">
      <div className="max-w-[1280px] mx-auto px-8">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-[20px] font-bold text-[var(--text)] no-underline">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[var(--purple)] to-[var(--amber)]" />
            EmberDocs
          </Link>
          <ul className="flex items-center gap-8 list-none m-0 p-0">
            <li>
              <a href="#features" className="font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors no-underline">
                Features
              </a>
            </li>
            <li>
              <Link href={EMBERDOCS_BASE_ROUTE as any} className="font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors no-underline">
                Docs
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/sturdy-barnacle/emberdocs"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors no-underline"
              >
                GitHub
              </a>
            </li>
          </ul>
          <Link
            href={`${EMBERDOCS_BASE_ROUTE}/getting-started/introduction` as any}
            className="px-6 py-3 bg-[var(--purple)] text-white rounded-[8px] font-semibold hover:translate-y-[-1px] hover:shadow-[0_4px_12px_rgba(139,92,246,0.4)] transition-all text-base no-underline"
          >
            Get Started →
          </Link>
        </nav>
      </div>
    </header>
  );
}
