import type { NavigationNode } from './types';

export interface NavDocument {
  title: string;
  path: string;
}

/**
 * Flattens navigation tree into a list of documents in order
 * Depth-first traversal to get natural reading order
 */
export function flattenNavigation(nodes: NavigationNode[]): NavDocument[] {
  const docs: NavDocument[] = [];

  const traverse = (nodes: NavigationNode[]) => {
    for (const node of nodes) {
      if (node.type === 'doc') {
        docs.push({
          title: node.title,
          path: node.path,
        });
      }
      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    }
  };

  traverse(nodes);

  return docs;
}

/**
 * Gets the previous and next documents in navigation order
 */
export function getPrevNextDocs(
  currentPath: string,
  navNodes: NavigationNode[]
): { prev?: NavDocument; next?: NavDocument } {
  const docs = flattenNavigation(navNodes);
  const currentIndex = docs.findIndex((d) => d.path === currentPath);

  if (currentIndex === -1) {
    return {};
  }

  return {
    prev: currentIndex > 0 ? docs[currentIndex - 1] : undefined,
    next: currentIndex < docs.length - 1 ? docs[currentIndex + 1] : undefined,
  };
}
