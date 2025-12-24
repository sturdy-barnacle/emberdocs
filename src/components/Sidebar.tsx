'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavigationNode } from '@/lib/types';

interface SidebarProps {
  items: NavigationNode[];
}

export function Sidebar({ items }: SidebarProps): JSX.Element {
  const pathname = usePathname();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  // Auto-expand folders containing current path
  useEffect(() => {
    const newExpanded = new Set<string>();
    const currentPath = pathname.replace(/^\/docs\/?/, '');

    const expandPath = (nodes: NavigationNode[]) => {
      for (const node of nodes) {
        if (node.type === 'folder' && node.children && node.children.length > 0) {
          // Check if this folder or any child is in the current path
          const isInPath = node.path.includes(currentPath) ||
            currentPath.startsWith(node.path.slice(1));

          if (isInPath) {
            newExpanded.add(node.id);
            expandPath(node.children);
          }
        }
      }
    };

    expandPath(items);
    setExpandedFolders(newExpanded);
  }, [pathname, items]);

  const toggleFolder = (id: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedFolders(newExpanded);
  };

  const isActive = (path: string): boolean => {
    return pathname === `/docs${path}` || pathname === `/docs${path}/`;
  };

  const renderNode = (node: NavigationNode, level: number = 0): JSX.Element => {
    const isFolder = node.type === 'folder';
    const isExpanded = expandedFolders.has(node.id);
    const isCurrentlyActive = isActive(node.path);

    return (
      <div key={node.id}>
        {isFolder ? (
          <button
            onClick={() => toggleFolder(node.id)}
            className={`
              w-full text-left px-4 py-2 rounded transition-colors flex items-center gap-2
              ${isCurrentlyActive ? 'bg-[var(--surface)] text-[var(--accent)]' : 'hover:bg-[var(--surface-hover)]'}
            `}
            style={{ paddingLeft: `${12 + level * 16}px` }}
          >
            <span className="inline-block w-4">
              {node.children && node.children.length > 0 && (
                <svg
                  className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </span>
            <span className="flex-1 text-sm font-medium">{node.title}</span>
          </button>
        ) : (
          <Link
            href={`/docs${node.path}` as any}
            className={`
              block px-4 py-2 rounded text-sm transition-colors
              ${isCurrentlyActive
                ? 'bg-[var(--surface)] text-[var(--accent)] font-medium'
                : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
              }
            `}
            style={{ paddingLeft: `${12 + level * 16}px` }}
          >
            {node.title}
          </Link>
        )}

        {isFolder && isExpanded && node.children && node.children.length > 0 && (
          <div>
            {node.children.map((child) => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav
      className="hidden lg:block bg-[var(--surface)] border-r border-[var(--border)] overflow-y-auto sticky"
      style={{
        position: 'sticky',
        top: '64px',
        height: 'calc(100vh - 64px)',
        width: '280px',
        paddingTop: '24px',
        paddingBottom: '24px',
      }}
    >
      <div className="space-y-1">
        {items.map((node) => renderNode(node))}
      </div>
    </nav>
  );
}
