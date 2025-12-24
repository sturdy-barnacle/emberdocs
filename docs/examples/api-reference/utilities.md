---
title: "Utilities Reference"
slug: "api-reference/utilities"
author: "EmberDocs Team"
date: "2025-01-15"
tags: ["api", "utilities"]
published: true
order: 9
---

# Utilities Reference

Helper functions and utilities for EmberDocs development.

## Content Parsing

### parseMarkdown()

Parse markdown file content with YAML frontmatter.

```typescript
function parseMarkdown(content: string): {
  frontmatter: Record<string, any>;
  body: string;
  toc: TocEntry[];
}
```

**Example:**

```typescript
import { parseMarkdown } from '@/lib/content';

const markdown = `---
title: "My Doc"
slug: "my-doc"
---

# Hello

This is content.`;

const parsed = parseMarkdown(markdown);
console.log(parsed.frontmatter.title); // "My Doc"
console.log(parsed.body); // "# Hello\n\nThis is content."
console.log(parsed.toc); // Array of headings
```

### extractHeadings()

Extract heading structure from markdown body.

```typescript
function extractHeadings(body: string): TocEntry[]
```

**Returns array of:**

```typescript
interface TocEntry {
  slug: string;        // URL-safe heading ID
  title: string;       // Heading text
  level: number;       // 1-6 for H1-H6
}
```

## Search Functions

### buildSearchIndex()

Generate full-text search index from document directory.

```typescript
async function buildSearchIndex(
  docsPath: string,
  options?: SearchIndexOptions
): Promise<SearchIndex>
```

**Options:**

```typescript
interface SearchIndexOptions {
  maxBodyWords?: number;      // Default: 500
  titleWeight?: number;       // Default: 3
  headingWeight?: number;     // Default: 2
  generateExcerpts?: boolean; // Default: true
}
```

**Example:**

```typescript
import { buildSearchIndex } from '@/lib/search';

const index = await buildSearchIndex('./docs', {
  maxBodyWords: 500,
  titleWeight: 3,
  headingWeight: 2,
});
```

### querySearchIndex()

Search pre-built index with natural language query.

```typescript
function querySearchIndex(
  index: FlexSearch.Index,
  documents: Record<string, SearchDocument>,
  query: string,
  limit?: number
): SearchResult[]
```

**Example:**

```typescript
import { querySearchIndex } from '@/lib/search';

const results = querySearchIndex(index, documents, "authentication", 10);
// Returns top 10 results sorted by relevance

results.forEach(result => {
  console.log(result.title);    // Document title
  console.log(result.excerpt);  // Preview text
  console.log(result.path);     // URL path
  console.log(result.score);    // Relevance score
});
```

### deserializeIndex()

Convert JSON serialized index back to queryable format.

```typescript
function deserializeIndex(json: string): {
  index: FlexSearch.Index;
  documents: Record<string, SearchDocument>;
}
```

### saveIndexToFile()

Write search index to JSON file.

```typescript
async function saveIndexToFile(
  filePath: string,
  index: SearchIndex
): Promise<void>
```

## Navigation Functions

### generateNavigation()

Build navigation tree from document structure.

```typescript
function generateNavigation(docsPath: string): NavigationNode
```

**Returns:**

```typescript
interface NavigationNode {
  id: string;
  title: string;
  path: string;
  children: NavigationNode[];
  frontmatter?: Record<string, any>;
  nodeMap: Record<string, NavigationNode>;
}
```

**Example:**

```typescript
import { generateNavigation } from '@/lib/navigation';

const nav = generateNavigation('./docs/examples');

// Access nested document
const deepDoc = nav.nodeMap['docs/examples/deep/nesting/many/levels/deep-doc'];
console.log(deepDoc.title); // Document title from frontmatter
```

### getBreadcrumbs()

Generate breadcrumb trail for current path.

```typescript
function getBreadcrumbs(
  nav: NavigationNode,
  path: string
): BreadcrumbItem[]
```

**Example:**

```typescript
import { getBreadcrumbs, generateNavigation } from '@/lib/navigation';

const nav = generateNavigation('./docs');
const breadcrumbs = getBreadcrumbs(nav, '/guides/advanced-features');

// Returns:
// [
//   { href: '/docs', label: 'Docs' },
//   { href: '/docs/guides', label: 'Guides' },
//   { href: '/docs/guides/advanced-features', label: 'Advanced Features' }
// ]
```

### flattenNavigation()

Convert navigation tree to flat list of all documents.

```typescript
function flattenNavigation(
  node: NavigationNode,
  depth?: number
): Array<NavigationNode & { depth: number }>
```

**Example:**

```typescript
const flat = flattenNavigation(nav);
flat.forEach(item => {
  console.log('  '.repeat(item.depth) + item.title);
  // Prints tree structure
});
```

## Type Definitions

### Document Types

```typescript
interface DocumentMetadata {
  title: string;
  slug: string;
  author?: string;
  date?: string;
  tags?: string[];
  published?: boolean;
  order?: number;
}

interface Document {
  id: string;
  path: string;
  frontmatter: DocumentMetadata;
  body: string;
  toc: TocEntry[];
}
```

### Search Types

```typescript
interface SearchDocument {
  id: string;
  title: string;
  path: string;
  body: string;
  excerpt?: string;
  tags?: string[];
}

interface SearchResult {
  id: string;
  title: string;
  path: string;
  excerpt: string;
  score: number;
  tags?: string[];
}

interface SearchIndex {
  documents: Record<string, SearchDocument>;
  index: FlexSearch.Index;
  metadata: {
    buildTime: number;
    documentCount: number;
    indexedWords: number;
  };
}
```

### Navigation Types

```typescript
interface NavigationNode {
  id: string;
  title: string;
  path: string;
  children: NavigationNode[];
  frontmatter?: DocumentMetadata;
  nodeMap: Record<string, NavigationNode>;
}

interface BreadcrumbItem {
  href: string;
  label: string;
}
```

## File System Functions

### getDocuments()

List all markdown documents in directory.

```typescript
function getDocuments(docsPath: string): Document[]
```

### getNestedDocs()

Find documents in nested subdirectories.

```typescript
function getNestedDocs(
  basePath: string,
  depth?: number
): Document[]
```

**Example:**

```typescript
// Get all docs up to 3 levels deep
const docs = getNestedDocs('./docs', 3);
```

### findDocBySlug()

Locate document by slug identifier.

```typescript
function findDocBySlug(
  documents: Document[],
  slug: string
): Document | undefined
```

**Example:**

```typescript
const doc = findDocBySlug(documents, 'guides/advanced-features');
if (doc) {
  console.log(doc.frontmatter.title);
}
```

## String Utilities

### slugify()

Convert text to URL-safe slug.

```typescript
function slugify(text: string): string
```

**Example:**

```typescript
slugify('Hello World!'); // "hello-world"
slugify('API Reference'); // "api-reference"
slugify('Special-Chars_123'); // "special-chars_123"
```

### titleCase()

Convert string to title case.

```typescript
function titleCase(text: string): string
```

**Example:**

```typescript
titleCase('hello world'); // "Hello World"
titleCase('api reference'); // "Api Reference"
```

### excerpt()

Generate preview text from content.

```typescript
function excerpt(text: string, length?: number): string
```

**Example:**

```typescript
const preview = excerpt(longContent, 150);
// Returns first 150 characters, truncated at word boundary
```

## Markdown Utilities

### highlightCode()

Syntax highlight code block using Shiki.

```typescript
async function highlightCode(
  code: string,
  language: string
): Promise<string>
```

**Example:**

```typescript
import { highlightCode } from '@/lib/markdown';

const html = await highlightCode('const x = 5;', 'typescript');
// Returns HTML with syntax highlighting
```

### getLanguageFromCodeBlock()

Extract language identifier from markdown code fence.

```typescript
function getLanguageFromCodeBlock(fence: string): string
```

**Example:**

```typescript
getLanguageFromCodeBlock('```typescript'); // "typescript"
getLanguageFromCodeBlock('```'); // ""
```

## Date Functions

### formatDate()

Format date for display.

```typescript
function formatDate(date: Date | string, format?: string): string
```

**Example:**

```typescript
formatDate('2025-01-15'); // "January 15, 2025"
formatDate(new Date(), 'short'); // "1/15/25"
```

### getLastModified()

Get file modification date.

```typescript
async function getLastModified(filePath: string): Promise<Date>
```

## Validation Functions

### isValidFrontmatter()

Check if frontmatter is valid.

```typescript
function isValidFrontmatter(
  frontmatter: Record<string, any>
): boolean
```

### validateDocument()

Validate complete document structure.

```typescript
function validateDocument(document: Document): {
  valid: boolean;
  errors: string[];
}
```

**Example:**

```typescript
const result = validateDocument(doc);
if (!result.valid) {
  result.errors.forEach(err => console.error(err));
}
```

## Performance Utilities

### memoizeAsync()

Cache async function results.

```typescript
function memoizeAsync<T>(
  fn: () => Promise<T>,
  ttl?: number
): () => Promise<T>
```

**Example:**

```typescript
const cachedIndex = memoizeAsync(
  () => buildSearchIndex('./docs'),
  3600000 // 1 hour TTL
);
```

## Next Steps

- See [Components](/docs/api-reference/components) for UI component API
- Review [Configuration](/docs/api-reference/configuration) for setup options
- Check [Advanced Features](/docs/guides/advanced-features) for integration patterns
