/**
 * Core type definitions for EmberDocs
 */

export interface DocumentMetadata {
  title: string;
  slug: string;
  author?: string;
  date?: string;
  tags?: string[];
  published?: boolean;
  order?: number;
}

export interface TocEntry {
  slug: string;
  title: string;
  level: number;
  children?: TocEntry[];
}

export interface BreadcrumbItem {
  href: string;
  label: string;
}

export interface SearchDocument {
  id: string;
  title: string;
  path: string;
  body: string;
  excerpt?: string;
  tags?: string[];
  headings?: string[];
}

export interface SearchResult {
  id: string;
  title: string;
  path: string;
  excerpt: string;
  score: number;
}

export interface SearchIndex {
  documents: Record<string, SearchDocument>;
  index?: any; // FlexSearch.Index type
  metadata: {
    buildTime: number;
    documentCount: number;
    indexedWords?: number;
  };
}

export type SerializedSearchIndex = SearchIndex;

export interface NavigationNode {
  id: string;
  title: string;
  path: string;
  type?: 'folder' | 'doc';
  parentId?: string | null | undefined;
  children?: NavigationNode[];
  frontmatter?: DocumentMetadata;
}

export interface NavigationStructure {
  roots: NavigationNode[];
  nodeMap: Record<string, NavigationNode>;
  versions: Version[];
  currentVersion?: string;
}

export interface Version {
  tag: string;
  label: string;
  isCurrent: boolean;
}

export interface ParsedDocument {
  frontmatter: Record<string, any>;
  body: string;
  toc: TocEntry[];
}

export type ContentData = ParsedDocument;

export interface ParseOptions {
  generateToc?: boolean;
  strictFrontmatter?: boolean;
}
