'use client';

import { useState, useRef, useEffect } from 'react';
import type { Version } from '@/lib/types';

interface VersionSwitcherProps {
  versions: Version[];
  currentVersion?: string;
  onVersionChange?: (version: string) => void;
}

export function VersionSwitcher({
  versions,
  currentVersion = 'latest',
  onVersionChange,
}: VersionSwitcherProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Find current version index
  useEffect(() => {
    const index = versions.findIndex((v) => v.isCurrent || v.tag === currentVersion);
    setSelectedIndex(index !== -1 ? index : 0);
  }, [versions, currentVersion]);

  // Handle keyboard navigation and focus management
  useEffect(() => {
    if (open) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      buttonRef.current?.focus();
    }

    const handleKey = (e: KeyboardEvent) => {
      if (!open) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'v') {
          e.preventDefault();
          setOpen(true);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, versions.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleVersionSelect(versions[selectedIndex].tag);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'auto';
    };
  }, [open, selectedIndex, versions]);

  const handleVersionSelect = (version: string) => {
    onVersionChange?.(version);
    setOpen(false);
  };

  const currentVersionObj = versions.find((v) => v.isCurrent) || versions[0];

  const getBadgeColor = (version: Version): string => {
    if (version.isCurrent) return 'bg-emerald-500/10 text-emerald-400';
    if (version.label === 'Beta') return 'bg-amber-500/10 text-amber-400';
    if (version.label === 'Deprecated') return 'bg-red-500/10 text-red-400';
    return 'bg-slate-500/10 text-slate-400';
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--surface-hover)] transition-colors text-sm"
        aria-label="Version selector"
      >
        <span className="text-[var(--muted)]">v{currentVersionObj.tag}</span>
        <svg
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          onClick={() => setOpen(false)}
          role="presentation"
        />
      )}

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-72 bg-[var(--bg)] border border-[var(--border)] rounded-lg shadow-2xl z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Version switcher"
        >
          <div className="p-4 border-b border-[var(--border)]">
            <h3 className="text-sm font-semibold text-[var(--text)]">Select Version</h3>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {versions.map((version, idx) => (
              <button
                key={version.tag}
                onClick={() => handleVersionSelect(version.tag)}
                className={`
                  w-full text-left px-4 py-3 border-b border-[var(--border)] last:border-b-0
                  transition-colors flex items-start justify-between
                  ${idx === selectedIndex ? 'bg-[var(--surface)]' : 'hover:bg-[var(--surface-hover)]'}
                `}
                role="option"
                aria-selected={idx === selectedIndex}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--text)]">v{version.tag}</span>
                    {version.label && (
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getBadgeColor(version)}`}>
                        {version.label}
                      </span>
                    )}
                  </div>
                  {version.isCurrent && (
                    <span className="text-xs text-[var(--muted)] mt-1">Current version</span>
                  )}
                </div>
                {version.isCurrent && (
                  <svg className="w-4 h-4 text-[var(--accent)] mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--muted)]">
            <kbd className="px-2 py-1 bg-[var(--bg)] rounded border border-[var(--border)] mr-2">↑↓</kbd>
            <span>Navigate</span>
            <kbd className="px-2 py-1 bg-[var(--bg)] rounded border border-[var(--border)] mx-2">Enter</kbd>
            <span>Select</span>
          </div>
        </div>
      )}
    </div>
  );
}
