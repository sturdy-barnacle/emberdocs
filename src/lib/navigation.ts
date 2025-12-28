/**
 * Navigation Module (D1.2)
 * Generates sidebar navigation from documentation file structure
 * Discovers markdown files, builds tree, detects versions, creates breadcrumbs
 */

import { execSync } from 'child_process';
import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative, sep } from 'path';
import {
  NavigationNode,
  NavigationStructure,
  BreadcrumbItem,
  Version,
  DocumentMetadata,
} from './types';
import { parseMarkdown } from './content';

/**
 * Discovers markdown documents from a root directory
 * Recursively scans for .md files and builds hierarchical structure
 *
 * @param rootPath - Root directory to scan (e.g., './docs')
 * @param currentPath - Current path during recursion (internal)
 * @param parentId - Parent node ID (internal)
 * @returns Array of NavigationNode entries (flat list before tree building)
 */
export function discoverDocuments(
  rootPath: string,
  currentPath: string = rootPath,
  parentId: string | null = null
): NavigationNode[] {
  const nodes: NavigationNode[] = [];

  try {
    const entries = readdirSync(currentPath, { withFileTypes: true });

    for (const entry of entries) {
      // Skip hidden files and node_modules
      if (entry.name.startsWith('.') || entry.name === 'node_modules') {
        continue;
      }

      const fullPath = join(currentPath, entry.name);
      const relativePath = relative(rootPath, fullPath);
      const id = relativePath.replace(/\\/g, '/');

      if (entry.isDirectory()) {
        // Create folder node
        const folderNode: NavigationNode = {
          id,
          title: entry.name,
          path: `/${id.replace(/\\/g, '/')}`,
          type: 'folder',
          parentId,
          children: [],
        };
        nodes.push(folderNode);

        // Recursively discover children
        const childNodes = discoverDocuments(rootPath, fullPath, id);
        nodes.push(...childNodes);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        // Read frontmatter to extract order and title
        let order: number | undefined;
        let frontmatter: DocumentMetadata | undefined;
        let title = entry.name.replace(/\.md$/, '');

        try {
          const content = readFileSync(fullPath, 'utf-8');
          const parsed = parseMarkdown(content, { generateToc: false });
          order = parsed.frontmatter.order as number | undefined;

          // Use title from frontmatter if available, otherwise use filename
          if (parsed.frontmatter.title) {
            title = parsed.frontmatter.title as string;
          }

          // Store frontmatter if it has useful metadata
          if (parsed.frontmatter.title || parsed.frontmatter.order !== undefined) {
            frontmatter = {
              title,
              slug: id.replace(/\.md$/, ''),
              order: order,
              ...(parsed.frontmatter.author && { author: parsed.frontmatter.author as string }),
              ...(parsed.frontmatter.date && { date: parsed.frontmatter.date as string }),
              ...(parsed.frontmatter.tags && { tags: parsed.frontmatter.tags as string[] }),
              ...(parsed.frontmatter.published !== undefined && { published: parsed.frontmatter.published as boolean }),
            };
          }
        } catch (error) {
          // If reading fails, continue without order
          console.warn(`Could not read frontmatter from ${fullPath}:`, error);
        }

        // Create doc node
        const docNode: NavigationNode = {
          id,
          title,
          path: `/${id.replace(/\.md$/, '').replace(/\\/g, '/')}`,
          type: 'doc',
          parentId,
          frontmatter,
        };
        nodes.push(docNode);
      }
    }
  } catch (error) {
    // Gracefully handle read errors
    console.warn(`Could not read directory ${currentPath}:`, error);
  }

  return nodes;
}

/**
 * Builds hierarchical tree structure from flat node list
 * Populates parent.children arrays and creates nodeMap
 *
 * @param nodes - Flat array of NavigationNode entries
 * @returns NavigationStructure with tree relationships and lookup map
 */
export function buildNavigationTree(nodes: NavigationNode[]): NavigationStructure {
  const nodeMap: Record<string, NavigationNode> = {};
  const roots: NavigationNode[] = [];

  // Build nodeMap and identify roots
  for (const node of nodes) {
    nodeMap[node.id] = { ...node, children: [] };
    if (node.parentId === null) {
      roots.push(nodeMap[node.id]);
    }
  }

  // Build parent-child relationships
  for (const node of nodes) {
    if (node.parentId && typeof node.parentId === 'string' && nodeMap[node.parentId]) {
      const parent = nodeMap[node.parentId];
      if (!parent.children) {
        parent.children = [];
      }
      parent.children.push(nodeMap[node.id]);
    }
  }

  // Copy order and title from index.md files to their parent folder nodes
  for (const node of Object.values(nodeMap)) {
    if (node.type === 'folder' && node.children) {
      // Find index.md child - check if child ID matches folder/id/index.md pattern
      const indexChild = node.children.find(
        (child) => child.type === 'doc' && (child.id === `${node.id}/index.md` || child.id.endsWith('/index.md'))
      );
      
      if (indexChild && indexChild.frontmatter) {
        // Copy order and title from index.md to folder
        const ensuredFrontmatter: DocumentMetadata = node.frontmatter ?? {
          title: node.title,
          slug: node.id.replace(/\.md$/, ''),
        };

        if (indexChild.frontmatter.order !== undefined) {
          ensuredFrontmatter.order = indexChild.frontmatter.order;
        }
        if (indexChild.frontmatter.title) {
          node.title = indexChild.frontmatter.title;
          ensuredFrontmatter.title = indexChild.frontmatter.title;
        }

        node.frontmatter = ensuredFrontmatter;
      }
    }
  }

  // Sort children: use order field from frontmatter if present, otherwise alphabetical
  const sortChildren = (node: NavigationNode) => {
    if (node.children) {
      node.children.sort((a, b) => {
        // Folders come before docs
        if (a.type !== b.type) {
          return a.type === 'folder' ? -1 : 1;
        }

        // Use order field if present (lower numbers come first)
        const aOrder = a.frontmatter?.order;
        const bOrder = b.frontmatter?.order;

        if (aOrder !== undefined && bOrder !== undefined) {
          return aOrder - bOrder;
        }
        // If only one has order, prioritize it
        if (aOrder !== undefined) return -1;
        if (bOrder !== undefined) return 1;

        // Fall back to alphabetical
        return a.title.localeCompare(b.title);
      });
      node.children.forEach(sortChildren);
    }
  };
  roots.forEach(sortChildren);

  // Sort roots themselves by order field or alphabetically
  // Priority: order field > type (folders/docs) > alphabetical
  roots.sort((a, b) => {
    // Use order field if present (lower numbers come first)
    const aOrder = a.frontmatter?.order;
    const bOrder = b.frontmatter?.order;

    // If both have order, sort by order (regardless of type)
    if (aOrder !== undefined && bOrder !== undefined) {
      return aOrder - bOrder;
    }
    // If only one has order, prioritize it (regardless of type)
    if (aOrder !== undefined) return -1;
    if (bOrder !== undefined) return 1;

    // If neither has order, then folders come before docs
    if (a.type !== b.type) {
      return a.type === 'folder' ? -1 : 1;
    }

    // Fall back to alphabetical
    return a.title.localeCompare(b.title);
  });

  return {
    roots,
    nodeMap,
    versions: [],
    currentVersion: undefined,
  };
}

/**
 * Detects available versions from Git tags
 * Falls back gracefully if Git is not available
 *
 * @param baseDir - Repository root directory (default: current working directory)
 * @returns Array of Version objects
 */
export function detectVersions(baseDir: string = process.cwd()): Version[] {
  const versions: Version[] = [];

  try {
    // Try to get all tags from git
    const tagsOutput = execSync('git tag', {
      cwd: baseDir,
      encoding: 'utf-8',
    });

    const tags = tagsOutput
      .trim()
      .split('\n')
      .filter((tag) => tag.length > 0)
      .reverse(); // Most recent first

    // Add each tag as a version
    tags.forEach((tag, index) => {
      versions.push({
        tag,
        label: tag,
        isCurrent: index === 0, // Most recent is current
      });
    });

    // If no tags found, create a default version
    if (versions.length === 0) {
      versions.push({
        tag: 'main',
        label: 'Latest',
        isCurrent: true,
      });
    }
  } catch (error) {
    // Git not available or error running git command
    // Gracefully fall back to single version
    versions.push({
      tag: 'main',
      label: 'Latest',
      isCurrent: true,
    });
  }

  return versions;
}

/**
 * Finds a node in the navigation structure by path
 * Handles path normalization (leading slash, trailing slash)
 *
 * @param structure - Navigation structure to search
 * @param pathname - Path to find (e.g., '/docs/getting-started')
 * @returns NavigationNode if found, undefined otherwise
 */
export function findNodeByPath(
  structure: NavigationStructure,
  pathname: string
): NavigationNode | undefined {
  // Normalize path: remove leading/trailing slashes
  const normalizedPath = `/${pathname.replace(/^\/+|\/+$/g, '')}`;

  // Search in nodeMap by matching paths
  for (const node of Object.values(structure.nodeMap)) {
    if (node.path === normalizedPath) {
      return node;
    }
  }

  return undefined;
}

/**
 * Generates breadcrumb trail for a given path
 * Shows parent hierarchy up to root
 *
 * @param structure - Navigation structure
 * @param pathname - Current path
 * @returns Array of breadcrumb items
 */
export function getBreadcrumbs(
  structure: NavigationStructure,
  pathname: string
): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [];
  const node = findNodeByPath(structure, pathname);

  if (!node) {
    return breadcrumbs;
  }

  // Build breadcrumb trail from root to current node
  const trail: NavigationNode[] = [node];
  let current = node;

  while (current.parentId && typeof current.parentId === 'string') {
    const parent = structure.nodeMap[current.parentId];
    if (parent) {
      trail.unshift(parent);
      current = parent;
    } else {
      break;
    }
  }

  // Convert to breadcrumb items
  return trail.map((item) => ({
    label: item.title,
    href: item.type === 'folder' ? item.path : item.path,
  }));
}

/**
 * Main entry point: generates complete navigation structure
 * Discovers docs, builds tree, detects versions
 *
 * @param docsPath - Path to docs directory (relative or absolute)
 * @param baseDir - Base directory for Git detection
 * @returns Complete NavigationStructure with tree and metadata
 */
export function generateNavigation(
  docsPath: string = './docs',
  baseDir: string = process.cwd()
): NavigationStructure {
  // Discover all documents
  const nodes = discoverDocuments(docsPath);

  // Build tree structure
  let structure = buildNavigationTree(nodes);

  // Detect versions
  const versions = detectVersions(baseDir);
  structure.versions = versions;
  structure.currentVersion = versions.find((v) => v.isCurrent)?.tag;

  return structure;
}

/**
 * Utility: converts a pathname to a node ID
 * Used for matching paths to node IDs in the tree
 *
 * @param pathname - URL path (e.g., '/docs/getting-started')
 * @returns Node ID (e.g., 'getting-started.md')
 */
export function pathnameToNodeId(pathname: string): string {
  return pathname
    .replace(/^\/+|\/+$/g, '') // Remove leading/trailing slashes
    .replace(/\//g, sep) // Convert slashes to OS separator
    .replace(/\.md$/, ''); // Remove .md extension if present
}

/**
 * Utility: converts a node ID to a URL pathname
 * Inverse of pathnameToNodeId
 *
 * @param nodeId - Node ID (e.g., 'getting-started' or 'guides/advanced')
 * @returns URL pathname (e.g., '/getting-started' or '/guides/advanced')
 */
export function nodeIdToPathname(nodeId: string): string {
  return `/${nodeId.replace(/\\/g, '/').replace(/\.md$/, '')}`;
}
