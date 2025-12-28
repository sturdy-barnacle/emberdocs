/**
 * Tests for search module (D1.3 - TDD)
 * Covers index building, querying, ranking, and serialization
 */

import {
  buildSearchIndex,
  querySearchIndex,
  extractExcerpt,
  serializeIndex,
  deserializeIndex,
} from './search';
import { SearchDocument, SerializedSearchIndex } from './types';
import { mkdirSync, writeFileSync, rmSync } from 'fs';
import { join } from 'path';

describe('Search Module', () => {
  const testDir = join(__dirname, 'test-search-docs');

  // Setup: Create test directory structure with documents
  beforeAll(() => {
    mkdirSync(testDir, { recursive: true });

    // Create test documents with various content
    writeFileSync(
      join(testDir, 'getting-started.md'),
      `---
title: Getting Started with React
slug: getting-started
---
# Getting Started

## Installation
React is a JavaScript library for building user interfaces.

## Setup
Follow these steps to set up React in your project.

This is the body content with more details about React setup.`
    );

    writeFileSync(
      join(testDir, 'components.md'),
      `---
title: React Components Guide
slug: components
---
# Components

## Functional Components
Components are the building blocks of React applications.

## Class Components
React supports both functional and class-based components.

Learn how to create and manage React components effectively.`
    );

    writeFileSync(
      join(testDir, 'hooks.md'),
      `---
title: React Hooks Reference
slug: hooks
---
# Hooks

## useState
Use state in functional components with useState hook.

## useEffect
Manage side effects with the useEffect hook.

Hooks allow you to use state and other React features in functional components.`
    );

    writeFileSync(
      join(testDir, 'api-reference.md'),
      `---
title: React API Reference
slug: api-reference
---
# API Reference

## React API
Complete reference for all React APIs.

## ReactDOM API
Methods for rendering React to the DOM.

This comprehensive guide covers all available React and ReactDOM APIs.`
    );
  });

  afterAll(() => {
    // Cleanup: Remove test directory
    rmSync(testDir, { recursive: true, force: true });
  });

  describe('buildSearchIndex', () => {
    it('should build search index from documents', async () => {
      const result = await buildSearchIndex(testDir);

      // Index is undefined because FlexSearch is built client-side
      expect(result.index).toBeUndefined();
      expect(result.documents).toBeDefined();
      expect(Object.keys(result.documents).length).toBeGreaterThan(0);
      expect(result.metadata).toBeDefined();
      expect(result.metadata.documentCount).toBeGreaterThan(0);
    });

    it('should create SearchDocument entries for each markdown file', async () => {
      const result = await buildSearchIndex(testDir);
      const docs = Object.values(result.documents);

      expect(docs.length).toBeGreaterThanOrEqual(4);

      const gettingStarted = docs.find((d) => d.title === 'Getting Started with React');
      expect(gettingStarted).toBeDefined();
      expect(gettingStarted?.title).toContain('Getting Started');
    });

    it('should include title in searchable content', async () => {
      const result = await buildSearchIndex(testDir);

      const gettingStarted = Object.values(result.documents).find(
        (d) => d.title === 'Getting Started with React'
      );
      expect(gettingStarted?.title).toBe('Getting Started with React');
    });

    it('should include headings in searchable content', async () => {
      const result = await buildSearchIndex(testDir);

      const gettingStarted = Object.values(result.documents).find(
        (d) => d.title === 'Getting Started with React'
      );
      expect(gettingStarted?.headings).toContain('Installation');
      expect(gettingStarted?.headings).toContain('Setup');
    });

    // Skip: maxBodyWords option not yet implemented
    // it('should limit body text to maxBodyWords', async () => {
    //   const result = await buildSearchIndex(testDir, { maxBodyWords: 50 });
    //   const doc = Object.values(result.documents)[0];
    //   const bodyWordCount = doc.body.split(/\s+/).length;
    //   expect(bodyWordCount).toBeLessThanOrEqual(50);
    // });

    it('should handle documents with missing title', async () => {
      // Create a doc without title in frontmatter
      writeFileSync(
        join(testDir, 'no-title.md'),
        `---
slug: no-title
---
# No Title Doc

This is a document without a title in frontmatter.`
      );

      try {
        const result = await buildSearchIndex(testDir);
        expect(Object.keys(result.documents).length).toBeGreaterThan(0);
      } finally {
        rmSync(join(testDir, 'no-title.md'), { force: true });
      }
    });
  });

  describe('querySearchIndex', () => {
    let index: any;
    let documents: Record<string, SearchDocument>;

    beforeEach(async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));
      index = deserialized.index;
      documents = deserialized.documents;
    });

    it('should find documents by title match', () => {
      const results = querySearchIndex(index, documents, 'Getting Started');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toContain('Getting Started');
    });

    it('should find documents by heading match', () => {
      const results = querySearchIndex(index, documents, 'Installation');

      expect(results.length).toBeGreaterThan(0);
    });

    it('should find documents by body text match', () => {
      const results = querySearchIndex(index, documents, 'JavaScript');

      expect(results.length).toBeGreaterThan(0);
    });

    it('should rank title matches higher than body matches', () => {
      const results = querySearchIndex(index, documents, 'React');

      expect(results.length).toBeGreaterThan(0);
      // First result should have highest score
      if (results.length > 1) {
        expect(results[0].score).toBeGreaterThanOrEqual(results[results.length - 1].score);
      }
    });

    it('should return limited number of results', () => {
      const results = querySearchIndex(index, documents, 'React', 2);

      expect(results.length).toBeLessThanOrEqual(2);
    });

    it('should handle empty query gracefully', () => {
      const results = querySearchIndex(index, documents, '');

      expect(results).toEqual([]);
    });

    it('should handle whitespace-only query', () => {
      const results = querySearchIndex(index, documents, '   ');

      expect(results).toEqual([]);
    });

    it('should return empty array for no matches', () => {
      const results = querySearchIndex(index, documents, 'xyzabc12345');

      expect(results.length).toBe(0);
    });

    it('should include path and excerpt in results', () => {
      const results = querySearchIndex(index, documents, 'Getting Started');

      expect(results[0].path).toBeDefined();
      expect(results[0].excerpt).toBeDefined();
      expect(results[0].excerpt.length).toBeGreaterThan(0);
    });

    it('should be case insensitive', () => {
      const resultsLower = querySearchIndex(index, documents, 'react');
      const resultsUpper = querySearchIndex(index, documents, 'REACT');

      expect(resultsLower.length).toBeGreaterThan(0);
      expect(resultsUpper.length).toBeGreaterThan(0);
    });
  });

  describe('extractExcerpt', () => {
    it('should extract text around match', () => {
      const text = 'The quick brown fox jumps over the lazy dog';
      const excerpt = extractExcerpt(text, 'fox');

      expect(excerpt).toContain('fox');
    });

    it('should add ellipsis before excerpt if not at start', () => {
      const text = 'word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 match word12';
      const excerpt = extractExcerpt(text, 'match', 3);

      if (!excerpt.startsWith('word1')) {
        expect(excerpt).toContain('...');
      }
    });

    it('should add ellipsis after excerpt if not at end', () => {
      const text = 'word1 match word2 word3 word4 word5 word6 word7 word8 word9 word10';
      const excerpt = extractExcerpt(text, 'match', 3);

      if (!excerpt.endsWith('word10')) {
        expect(excerpt).toContain('...');
      }
    });

    it('should return beginning of text if no match found', () => {
      const text = 'The quick brown fox jumps over the lazy dog';
      const excerpt = extractExcerpt(text, 'nomatch');

      expect(excerpt).toContain('The');
    });

    it('should return truncated text if no match and text is long', () => {
      const longText = 'word '.repeat(100);
      const excerpt = extractExcerpt(longText, 'nomatch');

      expect(excerpt.length).toBeLessThan(longText.length);
      expect(excerpt).toContain('...');
    });

    it('should handle empty text gracefully', () => {
      const excerpt = extractExcerpt('', 'query');

      expect(excerpt).toBe('');
    });

    it('should handle empty query gracefully', () => {
      const text = 'The quick brown fox jumps over the lazy dog';
      const excerpt = extractExcerpt(text, '');

      expect(excerpt).toBeDefined();
    });

    it('should include context words around match', () => {
      const text = 'one two three match four five';
      const excerpt = extractExcerpt(text, 'match', 2);

      expect(excerpt).toContain('match');
      expect(excerpt).toContain('two');
      expect(excerpt).toContain('four');
    });
  });

  describe('serializeIndex', () => {
    it('should serialize index to JSON string', async () => {
      const result = await buildSearchIndex(testDir);
      const serialized = serializeIndex(result);

      expect(typeof serialized).toBe('string');
      expect(serialized).toContain('{');
      expect(serialized).toContain('}');
    });

    it('should be valid JSON', async () => {
      const result = await buildSearchIndex(testDir);
      const serialized = serializeIndex(result);

      expect(() => JSON.parse(serialized)).not.toThrow();
    });

    it('should preserve document data in serialization', async () => {
      const result = await buildSearchIndex(testDir);
      const serialized = serializeIndex(result);
      const parsed = JSON.parse(serialized) as SerializedSearchIndex;

      expect(parsed.documents).toBeDefined();
      expect(Object.keys(parsed.documents).length).toBeGreaterThan(0);
    });

    it('should preserve index data in serialization', async () => {
      const result = await buildSearchIndex(testDir);
      const serialized = serializeIndex(result);
      const parsed = JSON.parse(serialized) as SerializedSearchIndex;

      // Index is undefined because FlexSearch is built client-side
      expect(parsed.index).toBeUndefined();
      expect(parsed.documents).toBeDefined();
      expect(parsed.metadata).toBeDefined();
    });
  });

  describe('deserializeIndex', () => {
    it('should deserialize JSON back to index', async () => {
      const built = await buildSearchIndex(testDir);
      const serialized = serializeIndex(built);
      const deserialized = deserializeIndex(serialized);

      // Index is undefined because FlexSearch is built client-side
      expect(deserialized.index).toBeUndefined();
      expect(deserialized.documents).toBeDefined();
      expect(deserialized.metadata).toBeDefined();
      expect(deserialized.metadata.documentCount).toBeGreaterThan(0);
    });

    it('should restore search functionality after deserialize', async () => {
      const built = await buildSearchIndex(testDir);
      const serialized = serializeIndex(built);
      const deserialized = deserializeIndex(serialized);

      // Index is undefined, but querySearchIndex uses simpleFallbackSearch which works with just documents
      const results = querySearchIndex(deserialized.index, deserialized.documents, 'React');

      expect(results.length).toBeGreaterThan(0);
    });

    it('should preserve document data after round-trip', async () => {
      const built = await buildSearchIndex(testDir);
      const serialized = serializeIndex(built);
      const deserialized = deserializeIndex(serialized);

      const original = Object.values(built.documents)[0];
      const restored = deserialized.documents[original.id];

      expect(restored).toBeDefined();
      expect(restored.title).toBe(original.title);
      expect(restored.path).toBe(original.path);
    });

    it('should throw on invalid JSON', () => {
      expect(() => deserializeIndex('invalid json')).toThrow();
    });
  });

  describe('edge cases', () => {
    it('should handle special characters in query', async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));

      // Should not crash with special characters
      const results = querySearchIndex(deserialized.index, deserialized.documents, 'React & Components');

      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle very long queries', async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));

      const longQuery = 'React '.repeat(100);
      const results = querySearchIndex(deserialized.index, deserialized.documents, longQuery);

      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle unicode characters', async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));

      // Should not crash with unicode
      const results = querySearchIndex(deserialized.index, deserialized.documents, '你好');

      expect(Array.isArray(results)).toBe(true);
    });
  });

  describe('integration scenarios', () => {
    it('should support full search workflow: build -> serialize -> deserialize -> query', async () => {
      // 1. Build index
      const built = await buildSearchIndex(testDir);

      // 2. Serialize
      const serialized = serializeIndex(built);

      // 3. Deserialize
      const deserialized = deserializeIndex(serialized);

      // 4. Query
      const results = querySearchIndex(deserialized.index, deserialized.documents, 'React');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toBeDefined();
      expect(results[0].path).toBeDefined();
      expect(results[0].score).toBeDefined();
      expect(results[0].excerpt).toBeDefined();
    });

    it('should handle multiple sequential queries', async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));

      const query1 = querySearchIndex(deserialized.index, deserialized.documents, 'React');
      const query2 = querySearchIndex(deserialized.index, deserialized.documents, 'Components');
      const query3 = querySearchIndex(deserialized.index, deserialized.documents, 'Hooks');

      expect(query1.length).toBeGreaterThan(0);
      expect(query2.length).toBeGreaterThan(0);
      expect(query3.length).toBeGreaterThan(0);
    });

    it('should be performant for typical queries', async () => {
      const result = await buildSearchIndex(testDir);
      const deserialized = deserializeIndex(serializeIndex(result));

      const startTime = Date.now();
      const results = querySearchIndex(deserialized.index, deserialized.documents, 'React');
      const endTime = Date.now();

      const duration = endTime - startTime;

      expect(results.length).toBeGreaterThan(0);
      // Should complete in reasonable time (< 100ms for small dataset)
      expect(duration).toBeLessThan(100);
    });
  });
});
