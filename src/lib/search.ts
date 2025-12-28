import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import FlexSearch from 'flexsearch';
import { EMBERDOCS_BASE_ROUTE } from './config';
import type { SearchDocument, SearchIndex, SearchResult } from './types';

function parseMarkdownFrontmatter(content: string): Record<string, any> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    return { title: 'Untitled', slug: '' };
  }

  const frontmatterStr = match[1];
  const frontmatter: Record<string, any> = {};
  const lines = frontmatterStr.split('\n');

  for (const line of lines) {
    const [key, ...valueParts] = line.split(':');
    if (!key.trim()) continue;
    const value = valueParts.join(':').trim();

    if (value.startsWith('[') && value.endsWith(']')) {
      frontmatter[key.trim()] = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim().replace(/^['"]|['"]$/g, ''));
    } else if (value === 'true' || value === 'false') {
      frontmatter[key.trim()] = value === 'true';
    } else if (!isNaN(Number(value))) {
      frontmatter[key.trim()] = Number(value);
    } else {
      frontmatter[key.trim()] = value.replace(/^['"]|['"]$/g, '');
    }
  }

  return frontmatter;
}

function extractBody(content: string): string {
  const match = content.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
  return match ? match[1] : content;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/^#+\s+/gm, '') // Remove headings
    .replace(/\*\*(.+?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.+?)\*/g, '$1') // Remove italic
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // Remove links
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks
    .replace(/`(.+?)`/g, '$1') // Remove inline code
    .replace(/[#*[\]|`-]/g, '') // Remove other markdown characters
    .trim();
}

function getExcerpt(text: string, maxLength: number = 150): string {
  const stripped = stripMarkdown(text);
  if (stripped.length <= maxLength) {
    return stripped;
  }
  // Find the last space before maxLength to avoid cutting words
  let truncated = stripped.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > maxLength * 0.75) {
    truncated = truncated.substring(0, lastSpace);
  }
  return truncated.trim() + '...';
}

function extractHeadings(content: string): string[] {
  const headings: string[] = [];
  const headingRegex = /^#+\s+(.+)$/gm;
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    headings.push(match[1].trim());
  }

  return headings;
}

function getAllMarkdownFiles(dir: string, prefix = ''): Array<{ path: string; slug: string }> {
  const files: Array<{ path: string; slug: string }> = [];

  try {
    const entries = readdirSync(dir);
    for (const entry of entries) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);

      if (stat.isDirectory()) {
        const newPrefix = prefix ? `${prefix}/${entry}` : entry;
        files.push(...getAllMarkdownFiles(fullPath, newPrefix));
      } else if (entry.endsWith('.md')) {
        const slug = prefix ? `${prefix}/${entry.replace('.md', '')}` : entry.replace('.md', '');
        files.push({ path: fullPath, slug });
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
  }

  return files;
}

export async function buildSearchIndex(docsPath: string): Promise<SearchIndex> {
  const documents: Record<string, SearchDocument> = {};
  const files = getAllMarkdownFiles(docsPath);

  for (const file of files) {
    try {
      const content = readFileSync(file.path, 'utf-8');
      const frontmatter = parseMarkdownFrontmatter(content);
      const body = extractBody(content);
      const plainBody = stripMarkdown(body);
      const headings = extractHeadings(body);

      const doc: SearchDocument = {
        id: file.slug,
        path: `${EMBERDOCS_BASE_ROUTE}/${file.slug}`,
        title: frontmatter.title || 'Untitled',
        body: plainBody,
        excerpt: getExcerpt(plainBody, 200),
        headings: headings.length > 0 ? headings : undefined,
      };

      documents[file.slug] = doc;
    } catch (error) {
      console.error(`Error processing file ${file.path}:`, error);
    }
  }

  // Count indexed words
  const indexedWords = Object.values(documents).reduce(
    (total, doc) => total + doc.body.split(/\s+/).length,
    0
  );

  return {
    documents,
    index: undefined, // FlexSearch index will be built on client-side
    metadata: {
      buildTime: Date.now(),
      documentCount: Object.keys(documents).length,
      indexedWords,
    },
  };
}

export async function saveIndexToFile(filePath: string, index: SearchIndex): Promise<void> {
  try {
    const dir = filePath.substring(0, filePath.lastIndexOf('/'));
    mkdirSync(dir, { recursive: true });
    writeFileSync(filePath, JSON.stringify(index, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error saving search index to ${filePath}:`, error);
    throw error;
  }
}

/**
 * Query search - now only used for server-side, client uses FlexSearch directly
 * Falls back to simple search since server-side doesn't need FlexSearch
 */
export function querySearchIndex(
  index: SearchIndex,
  documents: Record<string, SearchDocument>,
  query: string,
  limit: number = 10
): SearchResult[] {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return [];
  }

  return simpleFallbackSearch(documents, trimmedQuery, limit);
}

/**
 * Simple fallback search for when FlexSearch is not available
 */
function simpleFallbackSearch(
  documents: Record<string, SearchDocument>,
  query: string,
  limit: number
): SearchResult[] {
  const queryLower = query.toLowerCase();
  const results: SearchResult[] = [];

  for (const [slug, doc] of Object.entries(documents)) {
    const titleMatch = doc.title.toLowerCase().includes(queryLower);
    const bodyMatch = doc.body.toLowerCase().includes(queryLower);

    if (titleMatch || bodyMatch) {
      let score = 0;

      if (titleMatch) {
        const titleIndex = doc.title.toLowerCase().indexOf(queryLower);
        score += titleIndex === 0 ? 3 : 2;
      }

      if (bodyMatch) {
        const bodyIndex = doc.body.toLowerCase().indexOf(queryLower);
        score += bodyIndex === 0 ? 1.5 : 1;
      }

      const titleOccurrences = (doc.title.toLowerCase().match(new RegExp(queryLower, 'g')) || [])
        .length;
      const bodyOccurrences = (doc.body.toLowerCase().match(new RegExp(queryLower, 'g')) || [])
        .length;
      score += titleOccurrences * 0.5 + bodyOccurrences * 0.1;

      results.push({
        id: slug,
        title: doc.title,
        path: doc.path,
        excerpt: doc.excerpt || '',
        score,
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function serializeIndex(index: SearchIndex): string {
  return JSON.stringify(index);
}

export function deserializeIndex(serialized: string): SearchIndex {
  return JSON.parse(serialized);
}

export function extractExcerpt(text: string, query?: string, contextWords: number = 2): string {
  if (!text) return '';

  const stripped = stripMarkdown(text);

  // If no query provided, just return truncated text
  if (!query) {
    return getExcerpt(stripped, 150);
  }

  // Find the query in the text
  const queryLower = query.toLowerCase();
  const textLower = stripped.toLowerCase();
  const matchIndex = textLower.indexOf(queryLower);

  if (matchIndex === -1) {
    // Query not found, return beginning of text
    return getExcerpt(stripped, 150);
  }

  // Found the query, extract context around it
  const words = stripped.split(/\s+/);
  let charCount = 0;
  let matchWordIndex = -1;

  // Find which word contains the match
  for (let i = 0; i < words.length; i++) {
    const wordStart = charCount;
    const wordEnd = charCount + words[i].length;
    charCount += words[i].length + 1; // +1 for space

    if (wordStart <= matchIndex && matchIndex < wordEnd) {
      matchWordIndex = i;
      break;
    }
  }

  if (matchWordIndex === -1) {
    return getExcerpt(stripped, 150);
  }

  // Extract words with context
  const startIndex = Math.max(0, matchWordIndex - contextWords);
  const endIndex = Math.min(words.length, matchWordIndex + contextWords + 1);
  const contextWords_ = words.slice(startIndex, endIndex).join(' ');

  // Add ellipsis if not at the beginning or end
  let excerpt = contextWords_;
  if (startIndex > 0) excerpt = '...' + excerpt;
  if (endIndex < words.length) excerpt = excerpt + '...';

  return excerpt;
}
