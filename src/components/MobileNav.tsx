'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import type { NavigationNode } from '@/lib/types';

interface MobileNavProps {
  items: NavigationNode[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger Button - Only visible on mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 rounded-lg hover:bg-[var(--surface)] transition-colors"
        aria-label="Toggle mobile menu"
        aria-expanded={isOpen}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <nav
        className={`
          fixed top-0 left-0 h-full w-[280px] bg-[var(--bg)]
          border-r border-[var(--border)] z-50
          transform transition-transform duration-300 ease-in-out
          lg:hidden overflow-y-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        aria-label="Mobile navigation"
      >
        {/* Drawer Header */}
        <div className="sticky top-0 bg-[var(--bg)] border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
          <span className="font-semibold text-[var(--text)]">Documentation</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-[var(--surface)] transition-colors"
            aria-label="Close menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Navigation Items */}
        <div className="px-4 py-6">
          {items.map((node) => (
            <NavItem key={node.path || node.title} node={node} />
          ))}
        </div>
      </nav>
    </>
  );
}

interface NavItemProps {
  node: NavigationNode;
  depth?: number;
}

function NavItem({ node, depth = 0 }: NavItemProps) {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isActive = pathname === `/docs${node.path}`;

  // Auto-expand if this folder contains the active page
  useEffect(() => {
    if (hasChildren && node.children) {
      const containsActive = node.children.some((child) => {
        const checkPath = (n: NavigationNode): boolean => {
          if (pathname === `/docs${n.path}`) return true;
          if (n.children) return n.children.some(checkPath);
          return false;
        };
        return checkPath(child);
      });
      if (containsActive) setIsExpanded(true);
    }
  }, [pathname, hasChildren, node.children]);

  if (hasChildren) {
    return (
      <div className="mb-1">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`
            w-full flex items-center gap-2 px-3 py-2 rounded-lg
            text-left text-sm font-medium transition-colors
            hover:bg-[var(--surface)]
            ${isExpanded ? 'text-[var(--text)]' : 'text-[var(--muted)]'}
          `}
          style={{ paddingLeft: `${depth * 12 + 12}px` }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          >
            <polyline points="4 2 8 6 4 10" />
          </svg>
          {node.title}
        </button>
        {isExpanded && node.children && (
          <div className="mt-1">
            {node.children.map((child) => (
              <NavItem key={child.path || child.title} node={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={`/docs${node.path}` as any}
      className={`
        block px-3 py-2 rounded-lg text-sm transition-all
        ${isActive
          ? 'bg-[var(--accent)]/10 text-[var(--accent)] font-medium border-l-2 border-[var(--accent)]'
          : 'text-[var(--text)] hover:bg-[var(--surface)]'
        }
      `}
      style={{ paddingLeft: `${depth * 12 + 12}px` }}
    >
      {node.title}
    </Link>
  );
}
