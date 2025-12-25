'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { EMBERDOCS_BASE_ROUTE } from '@/lib/config';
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
    const basePathRegex = new RegExp(`^${EMBERDOCS_BASE_ROUTE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/?`);
    const currentPath = pathname.replace(basePathRegex, '');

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
    const fullPath = `${EMBERDOCS_BASE_ROUTE}${path}`;
    return pathname === fullPath || pathname === `${fullPath}/`;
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
              w-full text-left transition-all flex items-center gap-2 leading-[1.5]
              ${isCurrentlyActive
                ? 'text-[var(--purple)] bg-[rgba(139,92,246,0.1)] border-l-2 border-[var(--purple)] font-medium'
                : 'text-[var(--text-tertiary)] hover:text-[var(--text)] hover:bg-[rgba(139,92,246,0.1)]'
              }
            `}
            style={{ paddingLeft: level > 0 ? `${24 + level * 16}px` : '24px', paddingRight: '24px', paddingTop: '8px', paddingBottom: '8px', fontSize: '14px' }}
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
            <span className="flex-1">{node.title}</span>
          </button>
        ) : (
          <Link
            href={`${EMBERDOCS_BASE_ROUTE}${node.path}` as any}
            className={`
              block transition-all border-l-2 leading-[1.5]
              ${isCurrentlyActive
                ? 'text-[var(--purple)] bg-[rgba(139,92,246,0.1)] border-[var(--purple)] font-medium'
                : 'text-[var(--text-tertiary)] border-transparent hover:text-[var(--text)] hover:bg-[rgba(139,92,246,0.1)]'
              }
            `}
            style={{ 
              paddingLeft: level > 0 ? `${40 + level * 16}px` : '24px',
              paddingRight: '24px',
              paddingTop: '8px',
              paddingBottom: '8px',
              fontSize: level > 0 ? '13px' : '14px',
            }}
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

  const renderSection = (node: NavigationNode): JSX.Element => {
    if (node.type === 'folder' && node.children && node.children.length > 0) {
      return (
        <div key={node.id} className="mb-6">
          <div className="text-[12px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider px-6 mb-2" style={{ letterSpacing: '0.05em' }}>
            {node.title}
          </div>
          <nav>
            <ul className="list-none">
              {node.children.map((child) => (
                <li key={child.id} className="mb-0.5">
                  {renderNode(child)}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      );
    }
    return <div key={node.id}>{renderNode(node)}</div>;
  };

  return (
    <aside className="hidden lg:block bg-[var(--surface)] border-r border-[var(--border)] overflow-y-auto sticky w-[280px]">
      <div
        style={{
          position: 'sticky',
          top: '64px',
          height: 'calc(100vh - 64px)',
          paddingTop: '24px',
          paddingBottom: '24px',
        }}
      >
        <div className="space-y-6">
          {items.map((node) => renderSection(node))}
        </div>
      </div>
    </aside>
  );
}
