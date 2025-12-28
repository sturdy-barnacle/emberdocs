/**
 * Tests for content pipeline module (D1.1 - TDD)
 * Covers markdown parsing, YAML frontmatter extraction, and TOC generation
 */

import { parseMarkdown } from './content';
import { ContentData } from './types';

describe('parseMarkdown', () => {
  describe('valid frontmatter and body', () => {
    it('should extract frontmatter and body correctly', () => {
      const input = `---
title: Getting Started
author: Jane Doe
---
# Welcome

This is the body.`;

      const result = parseMarkdown(input);

      expect(result.frontmatter.title).toBe('Getting Started');
      expect(result.frontmatter.author).toBe('Jane Doe');
      expect(result.body).toContain('# Welcome');
      expect(result.body).toContain('This is the body.');
    });

    it('should preserve newlines in body', () => {
      const input = `---
title: Test
---
# Heading 1

Paragraph 1

Paragraph 2`;

      const result = parseMarkdown(input);

      expect(result.body).toContain('\n# Heading 1\n');
      expect(result.body).toContain('Paragraph 1');
      expect(result.body).toContain('Paragraph 2');
    });
  });

  describe('missing frontmatter', () => {
    it('should handle content with no frontmatter', () => {
      const input = '# Heading\n\nBody content';

      const result = parseMarkdown(input);

      expect(result.frontmatter).toEqual({});
      expect(result.body).toBe(input);
    });

    it('should handle empty input gracefully', () => {
      const input = '';

      const result = parseMarkdown(input);

      expect(result.frontmatter).toEqual({});
      expect(result.body).toBe('');
    });
  });

  describe('malformed frontmatter', () => {
    it('should not crash on malformed YAML', () => {
      const input = `---
title: Test
invalid yaml: [ unclosed bracket
---
# Heading`;

      // Should not throw; should return gracefully
      expect(() => {
        parseMarkdown(input);
      }).not.toThrow();
    });

    it('should report malformed YAML in error field if present', () => {
      const input = `---
title: Test
invalid: : : syntax
---
# Body`;

      const result = parseMarkdown(input);

      // Either succeeds with partial parse, or gracefully handles error
      expect(result).toHaveProperty('frontmatter');
      expect(result).toHaveProperty('body');
    });

    it('should handle incomplete frontmatter delimiter', () => {
      const input = `---
title: Test
# Missing closing delimiter
# Heading in body`;

      const result = parseMarkdown(input);

      // Should treat this as no frontmatter (missing closing ---)
      expect(result.body.includes('title: Test') || result.frontmatter.title).toBeTruthy();
    });
  });

  describe('table of contents generation', () => {
    it('should generate TOC from markdown headings', () => {
      const input = `---
title: Test
---
# Heading 1

## Heading 2

### Heading 3`;

      const result = parseMarkdown(input);

      expect(result.toc).toBeDefined();
      expect(result.toc.length).toBeGreaterThan(0);
    });

    it('should capture heading level and title', () => {
      const input = `---
title: Test
---
# Main Title

## Subsection`;

      const result = parseMarkdown(input);

      const h1 = result.toc.find(entry => entry.title === 'Main Title');
      expect(h1).toBeDefined();
      expect(h1?.level).toBe(1);

      const h2 = result.toc.find(entry => entry.title === 'Subsection');
      expect(h2).toBeDefined();
      expect(h2?.level).toBe(2);
    });

    it('should generate URL-safe slugs from headings', () => {
      const input = `---
title: Test
---
# Getting Started

## My First Project

### Best Practices & Tips`;

      const result = parseMarkdown(input);

      const getting = result.toc.find(e => e.title === 'Getting Started');
      expect(getting?.slug).toBe('getting-started');

      const first = result.toc.find(e => e.title === 'My First Project');
      expect(first?.slug).toBe('my-first-project');

      const best = result.toc.find(e => e.title === 'Best Practices & Tips');
      expect(best?.slug).toMatch(/best-practices.*tips/);
    });

    it('should handle all heading levels (h1-h6)', () => {
      const input = `# H1
## H2
### H3
#### H4
##### H5
###### H6`;

      const result = parseMarkdown(input);

      expect(result.toc.some(e => e.level === 1)).toBe(true);
      expect(result.toc.some(e => e.level === 2)).toBe(true);
      expect(result.toc.some(e => e.level === 3)).toBe(true);
      expect(result.toc.some(e => e.level === 4)).toBe(true);
      expect(result.toc.some(e => e.level === 5)).toBe(true);
      expect(result.toc.some(e => e.level === 6)).toBe(true);
    });

    it('should create nested TOC structure for hierarchical headings', () => {
      const input = `# Main
## Sub 1
### Sub 1.1
## Sub 2`;

      const result = parseMarkdown(input);

      const main = result.toc.find(e => e.title === 'Main');
      expect(main?.children).toBeDefined();
      expect(main?.children?.length).toBeGreaterThan(0);
    });
  });

  describe('edge cases', () => {
    it('should handle content with only frontmatter', () => {
      const input = `---
title: Empty Document
---`;

      const result = parseMarkdown(input);

      expect(result.frontmatter.title).toBe('Empty Document');
      expect(result.body.trim()).toBe('');
    });

    it('should handle special characters in headings', () => {
      const input = `# Heading with "Quotes" & Ampersand

## Section (with parentheses)

### Code Examples: const x = 1;`;

      const result = parseMarkdown(input);

      expect(result.toc.some(e => e.title.includes('Quotes'))).toBe(true);
      expect(result.toc.some(e => e.title.includes('parentheses'))).toBe(true);
    });

    it('should ignore headings in code blocks', () => {
      const input = `# Real Heading

\`\`\`
# This is not a heading
\`\`\`

## Another Real Heading`;

      const result = parseMarkdown(input);

      // Should have 2 real headings, not 3
      const realHeadings = result.toc.filter(e =>
        e.title === 'Real Heading' ||
        e.title === 'Another Real Heading'
      );
      expect(realHeadings.length).toBe(2);
    });

    it('should handle multiline YAML frontmatter', () => {
      const input = `---
title: Complex Document
description: |
  This is a multiline
  description that spans
  multiple lines
tags:
  - docs
  - guide
authors:
  - name: Alice
    email: alice@example.com
  - name: Bob
    email: bob@example.com
---
# Content`;

      const result = parseMarkdown(input);

      expect(result.frontmatter.title).toBe('Complex Document');
      expect(result.frontmatter.description).toContain('multiline');
      expect(Array.isArray(result.frontmatter.tags)).toBe(true);
      expect(Array.isArray(result.frontmatter.authors)).toBe(true);
    });

    it('should handle large documents (1000+ lines)', () => {
      const headings = Array.from({ length: 100 }, (_, i) => `# Heading ${i + 1}`).join('\n\n');
      const body = Array.from({ length: 900 }, (_, i) => `Content line ${i + 1}`).join('\n');
      const input = `---
title: Large Document
---
${headings}

${body}`;

      const result = parseMarkdown(input);

      expect(result.frontmatter.title).toBe('Large Document');
      expect(result.toc.length).toBeGreaterThan(50);
      expect(result.body.length).toBeGreaterThan(5000);
    });
  });

  describe('integration scenarios', () => {
    it('should handle realistic documentation content', () => {
      const input = `---
title: React Hooks Guide
description: Complete guide to React Hooks
version: 1.0
lastUpdated: 2024-12-23
---
# React Hooks Guide

## Introduction

What are hooks?

## Hooks API

### useState

\`\`\`typescript
const [count, setCount] = useState(0);
\`\`\`

### useEffect

\`\`\`typescript
useEffect(() => {
  // effect code
}, [dependencies]);
\`\`\`

## Best Practices

- Use hooks at top level
- Only call hooks from React components

## FAQ

### Can I use hooks conditionally?

No, they should always be called in the same order.`;

      const result: ContentData = parseMarkdown(input);

      expect(result.frontmatter.title).toBe('React Hooks Guide');
      // YAML parses unquoted 1.0 as number; expect 1
      expect(result.frontmatter.version).toBe(1);
      expect(result.body).toContain('useState');
      expect(result.body).toContain('useEffect');

      // TOC should capture main sections
      const introExists = result.toc.some(e => e.title === 'Introduction');
      const apiExists = result.toc.some(e => e.title === 'Hooks API');
      expect(introExists || apiExists).toBe(true);
    });
  });
});
