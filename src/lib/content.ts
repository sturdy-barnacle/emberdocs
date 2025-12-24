/**
 * Content Pipeline Module (D1.1)
 * Parses markdown/MDX files with YAML frontmatter and generates table of contents
 */

import yaml from 'js-yaml';
import { ContentData, TocEntry, ParseOptions } from './types';

/**
 * Main content parsing function
 * Extracts frontmatter, body, and generates table of contents
 * Handles errors gracefully (no throwing on malformed input)
 *
 * @param input - Raw markdown content with optional YAML frontmatter
 * @param options - Parsing options (optional)
 * @returns Parsed content with frontmatter, body, and TOC
 */
export function parseMarkdown(
  input: string,
  options: ParseOptions = {}
): ContentData {
  const {
    generateToc = true,
    strictFrontmatter = false,
  } = options;

  // Split frontmatter from body
  const { frontmatter, body } = extractFrontmatter(input, strictFrontmatter);

  // Generate table of contents from body headings
  const toc = generateToc ? generateTableOfContents(body) : [];

  return {
    frontmatter,
    body,
    toc,
  };
}

/**
 * Splits input into frontmatter and body
 * Frontmatter is YAML between --- delimiters at start of file
 *
 * @param input - Raw markdown content
 * @param strict - Whether to throw on parse errors
 * @returns Object with parsed frontmatter object and remaining body text
 */
function extractFrontmatter(
  input: string,
  strict: boolean
): { frontmatter: Record<string, any>; body: string } {
  // Check if input starts with ---
  if (!input.startsWith('---')) {
    return { frontmatter: {}, body: input };
  }

  // Find closing --- delimiter
  const lines = input.split('\n');
  let closingIndex = -1;

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      closingIndex = i;
      break;
    }
  }

  // No closing delimiter found; treat as no frontmatter
  if (closingIndex === -1) {
    return { frontmatter: {}, body: input };
  }

  // Extract frontmatter and body
  const frontmatterText = lines.slice(1, closingIndex).join('\n');
  // Body starts right after the closing --- delimiter with a newline
  const bodyText = '\n' + lines.slice(closingIndex + 1).join('\n');

  // Parse YAML frontmatter
  let frontmatter: Record<string, any> = {};

  if (frontmatterText.trim()) {
    try {
      const parsed = yaml.load(frontmatterText);
      frontmatter = typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, any>)
        : {};
    } catch (error) {
      // Gracefully handle YAML parse errors
      if (strict) {
        throw error;
      }
      // In non-strict mode, return empty frontmatter and treat whole input as body
      return { frontmatter: {}, body: input };
    }
  }

  return { frontmatter, body: bodyText };
}

/**
 * Generates table of contents from markdown headings
 * Returns flat array of all headings, with nested structure in children field
 * Excludes headings inside code blocks
 *
 * @param markdown - Markdown content to scan for headings
 * @returns Array of TOC entries in document order (flat, with children populated)
 */
function generateTableOfContents(markdown: string): TocEntry[] {
  if (!markdown || !markdown.trim()) {
    return [];
  }

  // Find all headings, excluding those in code blocks
  const lines = markdown.split('\n');
  const headings: TocEntry[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    // Track code block state (``` delimiters)
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }

    // Skip lines inside code blocks
    if (inCodeBlock) {
      continue;
    }

    // Match markdown headings: # through ######
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const title = match[2].trim();
      const slug = generateSlug(title);

      headings.push({
        level,
        title,
        slug,
      });
    }
  }

  // Build nested structure for children relationships
  buildNestedStructure(headings);

  // Return flat array (but with children populated)
  return headings;
}

/**
 * Populates children relationships in flat heading array
 * Modifies array in place; maintains flat root structure with nested children
 * Each heading's children are all direct descendants (currentLevel + 1)
 *
 * @param headings - Flat array of heading entries (modified in place)
 */
function buildNestedStructure(headings: TocEntry[]): void {
  for (let i = 0; i < headings.length; i++) {
    const current = headings[i];
    const currentLevel = current.level;
    const children: TocEntry[] = [];

    // Find all direct children (level = currentLevel + 1) until we hit same/lower level
    let j = i + 1;
    while (j < headings.length && headings[j].level > currentLevel) {
      if (headings[j].level === currentLevel + 1) {
        // Only add direct children (not grandchildren)
        children.push(headings[j]);
      }
      j++;
    }

    if (children.length > 0) {
      current.children = children;
    }
  }
}

/**
 * Generates URL-safe slug from heading text
 * Converts to lowercase, removes special characters, replaces spaces with hyphens
 *
 * @param text - Heading text (e.g., "Getting Started")
 * @returns URL-safe slug (e.g., "getting-started")
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    // Replace ampersands and other common symbols
    .replace(/&/g, 'and')
    // Remove or replace special characters
    .replace(/[^\w\s-]/g, '')
    // Replace multiple spaces with single hyphen
    .replace(/\s+/g, '-')
    // Remove leading/trailing hyphens
    .replace(/^-+|-+$/g, '');
}

/**
 * Utility function to flatten TOC for search/navigation
 * Useful for generating flat lists from hierarchical structure
 *
 * @param toc - Nested TOC array
 * @returns Flat array of all TOC entries
 */
export function flattenToc(toc: TocEntry[]): TocEntry[] {
  const flat: TocEntry[] = [];

  function traverse(entries: TocEntry[]) {
    for (const entry of entries) {
      flat.push(entry);
      if (entry.children) {
        traverse(entry.children);
      }
    }
  }

  traverse(toc);
  return flat;
}
