'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';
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
        className="lg:hidden p-2 hover:bg-[var(--surface)] transition-colors"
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
          className="fixed inset-0 bg-black/70 backdrop-blur-[2px] z-[150] lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <nav
        className={`
          fixed top-0 left-0 h-full w-[280px] bg-[var(--surface)]
          border-r border-[var(--border)] z-[200]
          transform transition-transform duration-300 ease-in-out
          lg:hidden overflow-y-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        aria-label="Mobile navigation"
      >
        {/* Drawer Header */}
        <div className="sticky top-0 bg-[var(--surface)] border-b border-[var(--border)] p-4 flex items-center justify-between">
          <span className="font-semibold text-[var(--text)]">Documentation</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-[var(--surface)] transition-colors"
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
        <div className="px-4 py-4">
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
  const isActive = pathname === `${EMBERDOCS_BASE_ROUTE}${node.path}`;

  // Auto-expand if this folder contains the active page
  useEffect(() => {
    if (hasChildren && node.children) {
      const containsActive = node.children.some((child) => {
        const checkPath = (n: NavigationNode): boolean => {
          if (pathname === `${EMBERDOCS_BASE_ROUTE}${n.path}`) return true;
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
      <div className="mb-0.5">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`
            w-full flex items-center gap-2 px-4 py-2.5 border-l-2 border-transparent
            text-left text-sm font-medium transition-all
            active:bg-[var(--surface-hover)]
            ${isExpanded ? 'text-[var(--text)]' : 'text-[var(--text-secondary)]'}
          `}
          style={{ paddingLeft: `${depth * 12 + 16}px`, paddingRight: '12px' }}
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
            className={`transition-transform text-[var(--text-tertiary)] ${isExpanded ? 'rotate-90' : ''}`}
          >
            <polyline points="4 2 8 6 4 10" />
          </svg>
          {node.title}
        </button>
        {isExpanded && node.children && (
          <div className="bg-black/20">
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
      href={`${EMBERDOCS_BASE_ROUTE}${node.path}` as any}
      className={`
        block px-4 py-2.5 text-sm transition-all border-l-2
        ${isActive
          ? 'bg-[rgba(139,92,246,0.1)] text-[var(--purple)] font-medium border-[var(--purple)]'
          : 'text-[var(--text-secondary)] border-transparent active:bg-[var(--surface-hover)]'
        }
      `}
      style={{ paddingLeft: `${depth * 12 + 16}px` }}
    >
      {node.title}
    </Link>
  );
}
