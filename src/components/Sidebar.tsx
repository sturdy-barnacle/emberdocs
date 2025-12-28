'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const sidebarCloseRef = useRef<HTMLButtonElement>(null);
  const sidebarToggleRef = useRef<HTMLButtonElement>(null);

  // Auto-expand folders containing current path
  useEffect(() => {
    const newExpanded = new Set<string>();
    const basePathRegex = new RegExp(`^${EMBERDOCS_BASE_ROUTE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/?`);
    const currentDocPath = pathname
      .replace(basePathRegex, '')
      .replace(/^\/+|\/+$/g, '');

    if (!currentDocPath) {
      setExpandedFolders(newExpanded);
      return;
    }

    const expandPath = (nodes: NavigationNode[]) => {
      for (const node of nodes) {
        if (node.type === 'folder' && node.children && node.children.length > 0) {
          const folderPath = node.path.replace(/^\/+|\/+$/g, '');
          const isInPath = currentDocPath === folderPath || currentDocPath.startsWith(`${folderPath}/`);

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

  // Close mobile menu on pathname change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open and manage focus
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Focus the close button when sidebar opens
      setTimeout(() => {
        sidebarCloseRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
      // Return focus to toggle button when sidebar closes
      setTimeout(() => {
        sidebarToggleRef.current?.focus();
      }, 100);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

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

  const renderNode = (node: NavigationNode, level: number = 0, isIndexLink: boolean = false): JSX.Element => {
    const isFolder = node.type === 'folder';
    const isExpanded = expandedFolders.has(node.id);
    const isCurrentlyActive = isActive(node.path);

    if (isFolder && node.children && node.children.length > 0) {
      return (
        <li key={node.id}>
          <button
            onClick={() => toggleFolder(node.id)}
            className={`sidebar-link ${isCurrentlyActive ? 'active' : ''} ${level > 0 ? 'nested' : ''}`}
          >
            {node.title}
          </button>
          {isExpanded && (
            <ul className="sidebar-nav">
              {node.children.map((child) => renderNode(child, level + 1))}
            </ul>
          )}
        </li>
      );
    }

    return (
      <li key={node.id}>
        <Link
          href={`${EMBERDOCS_BASE_ROUTE}${node.path}` as any}
          onClick={() => setMobileMenuOpen(false)}
          className={`sidebar-link ${isCurrentlyActive ? 'active' : ''} ${level > 0 ? 'nested' : ''} ${isIndexLink ? 'sidebar-index-link' : ''}`}
        >
          {node.title}
        </Link>
      </li>
    );
  };

  const renderSection = (node: NavigationNode, index: number): JSX.Element => {
    if (node.type === 'folder' && node.children && node.children.length > 0) {
      return (
        <div key={node.id} className="sidebar-section">
          <div className="sidebar-title">
            {node.title}
          </div>
          <nav>
            <ul className="sidebar-nav">
              {node.children.map((child) => renderNode(child))}
            </ul>
          </nav>
        </div>
      );
    }
    // Root-level doc (like index.md) - add special class and wrapper
    const isIndexLink = node.path === '/index' || node.id === 'index.md';
    if (isIndexLink) {
      return (
        <div key={node.id} className="sidebar-index-wrapper">
          <ul className="sidebar-nav">
            {renderNode(node, 0, isIndexLink)}
          </ul>
        </div>
      );
    }
    return (
      <div key={node.id}>
        <ul className="sidebar-nav">
          {renderNode(node)}
        </ul>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        ref={sidebarToggleRef}
        className="sidebar-mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={mobileMenuOpen}
      >
        <span className="sidebar-toggle-icon">
          <span></span>
          <span></span>
          <span></span>
        </span>
        <span className="sidebar-toggle-text">Menu</span>
      </button>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div
          className="sidebar-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {/* Sidebar - Desktop visible, Mobile as drawer */}
      <aside ref={sidebarRef} className={`docs-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header-mobile">
          <span className="sidebar-title-mobile">Navigation</span>
          <button
            ref={sidebarCloseRef}
            className="sidebar-close-button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="sidebar-content">
          {items.map((node, index) => renderSection(node, index))}
        </div>
      </aside>
    </>
  );
}
