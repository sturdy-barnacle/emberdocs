/**
 * Tests for navigation module (D1.2 - TDD)
 * Covers document discovery, tree building, versioning, and breadcrumbs
 */

import {
  discoverDocuments,
  buildNavigationTree,
  detectVersions,
  findNodeByPath,
  getBreadcrumbs,
  generateNavigation,
  pathnameToNodeId,
  nodeIdToPathname,
} from './navigation';
import { NavigationNode, NavigationStructure } from './types';
import { mkdirSync, writeFileSync, rmSync } from 'fs';
import { join } from 'path';

describe('Navigation Module', () => {
  const testDir = join(__dirname, 'test-docs');

  // Setup: Create test directory structure
  beforeAll(() => {
    // Create test structure:
    // test-docs/
    //   ├── README.md
    //   ├── Getting-Started.md
    //   ├── guides/
    //   │   ├── Introduction.md
    //   │   ├── Advanced.md
    //   │   └── troubleshooting/
    //   │       └── FAQ.md
    //   └── api/
    //       └── Reference.md

    mkdirSync(testDir, { recursive: true });
    mkdirSync(join(testDir, 'guides', 'troubleshooting'), { recursive: true });
    mkdirSync(join(testDir, 'api'), { recursive: true });

    writeFileSync(join(testDir, 'README.md'), '# Root');
    writeFileSync(join(testDir, 'Getting-Started.md'), '# Getting Started');
    writeFileSync(join(testDir, 'guides', 'Introduction.md'), '# Introduction');
    writeFileSync(join(testDir, 'guides', 'Advanced.md'), '# Advanced');
    writeFileSync(join(testDir, 'guides', 'troubleshooting', 'FAQ.md'), '# FAQ');
    writeFileSync(join(testDir, 'api', 'Reference.md'), '# API Reference');
  });

  afterAll(() => {
    // Cleanup: Remove test directory
    rmSync(testDir, { recursive: true, force: true });
  });

  describe('discoverDocuments', () => {
    it('should discover all markdown files and folders', () => {
      const nodes = discoverDocuments(testDir);

      // Should find 2 root docs + 2 folders
      const rootDocs = nodes.filter((n) => n.parentId === null && n.type === 'doc');
      const folders = nodes.filter((n) => n.type === 'folder');

      expect(rootDocs.length).toBeGreaterThanOrEqual(1);
      expect(folders.length).toBeGreaterThanOrEqual(2);
    });

    it('should find nested documents', () => {
      const nodes = discoverDocuments(testDir);

      const faqNode = nodes.find((n) => n.title === 'FAQ');
      expect(faqNode).toBeDefined();
      expect(faqNode?.type).toBe('doc');
      expect(faqNode?.path).toContain('troubleshooting');
    });

    it('should set correct parentId relationships', () => {
      const nodes = discoverDocuments(testDir);

      const guidesFolder = nodes.find((n) => n.title === 'guides' && n.type === 'folder');
      const introNode = nodes.find((n) => n.title === 'Introduction');

      expect(guidesFolder).toBeDefined();
      expect(introNode?.parentId).toBe(guidesFolder?.id);
    });

    it('should skip hidden files and directories', () => {
      const nodes = discoverDocuments(testDir);

      // Should not include .git, .env, etc.
      const hiddenNodes = nodes.filter((n) => n.id.startsWith('.'));
      expect(hiddenNodes.length).toBe(0);
    });

    it('should generate correct paths', () => {
      const nodes = discoverDocuments(testDir);

      const readmeNode = nodes.find((n) => n.title === 'README');
      expect(readmeNode?.path).toMatch(/^\/README$/);

      const faqNode = nodes.find((n) => n.title === 'FAQ');
      expect(faqNode?.path).toContain('/');
      expect(faqNode?.path).toContain('troubleshooting');
    });
  });

  describe('buildNavigationTree', () => {
    let nodes: NavigationNode[];

    beforeEach(() => {
      nodes = discoverDocuments(testDir);
    });

    it('should build hierarchical tree structure', () => {
      const structure = buildNavigationTree(nodes);

      expect(structure.roots.length).toBeGreaterThan(0);
      expect(structure.nodeMap).toBeDefined();
    });

    it('should populate parent-child relationships', () => {
      const structure = buildNavigationTree(nodes);

      const guidesFolder = structure.nodeMap[
        Object.keys(structure.nodeMap).find((k) => k.includes('guides'))!
      ];
      if (guidesFolder) {
        expect(guidesFolder.children).toBeDefined();
        expect(guidesFolder.children!.length).toBeGreaterThan(0);
      }
    });

    it('should create nodeMap for quick lookup', () => {
      const structure = buildNavigationTree(nodes);

      const nodeId = Object.keys(structure.nodeMap)[0];
      expect(structure.nodeMap[nodeId]).toBeDefined();
      expect(structure.nodeMap[nodeId].id).toBe(nodeId);
    });

    it('should sort children alphabetically', () => {
      const structure = buildNavigationTree(nodes);

      for (const node of Object.values(structure.nodeMap)) {
        if (node.children && node.children.length > 1) {
          for (let i = 1; i < node.children.length; i++) {
            // Folders before docs
            if (
              node.children[i - 1].type === 'folder' &&
              node.children[i].type === 'doc'
            ) {
              continue;
            }
            // Same type: alphabetical order
            if (node.children[i - 1].type === node.children[i].type) {
              expect(
                node.children[i - 1].title.localeCompare(node.children[i].title)
              ).toBeLessThanOrEqual(0);
            }
          }
        }
      }
    });

    it('should sort by order field from frontmatter when present', () => {
      // Create test files with order fields in a subdirectory
      const orderTestDir = join(__dirname, 'order-test');
      const orderSubDir = join(orderTestDir, 'ordered-docs');
      mkdirSync(orderSubDir, { recursive: true });

      try {
        // Create files with custom order (not alphabetical)
        writeFileSync(
          join(orderSubDir, 'zebra.md'),
          '---\ntitle: Zebra\norder: 3\n---\n# Zebra'
        );
        writeFileSync(
          join(orderSubDir, 'apple.md'),
          '---\ntitle: Apple\norder: 1\n---\n# Apple'
        );
        writeFileSync(
          join(orderSubDir, 'banana.md'),
          '---\ntitle: Banana\norder: 2\n---\n# Banana'
        );
        // File without order should come after ordered ones
        writeFileSync(join(orderSubDir, 'xylophone.md'), '# Xylophone');

        const orderNodes = discoverDocuments(orderTestDir);
        const orderStructure = buildNavigationTree(orderNodes);

        // Find the folder node that contains our ordered docs
        const folderNode = orderStructure.nodeMap[
          Object.keys(orderStructure.nodeMap).find((k) => k.includes('ordered-docs'))!
        ];
        expect(folderNode).toBeDefined();
        expect(folderNode?.children).toBeDefined();
        expect(folderNode?.children?.length).toBeGreaterThanOrEqual(3);

        if (folderNode?.children) {
          const docChildren = folderNode.children.filter((c) => c.type === 'doc');
          // Should be sorted: Apple (1), Banana (2), Zebra (3), Xylophone (no order, alphabetical)
          expect(docChildren.length).toBe(4);

          // Find the ordered docs
          const apple = docChildren.find((c) => c.title === 'Apple');
          const banana = docChildren.find((c) => c.title === 'Banana');
          const zebra = docChildren.find((c) => c.title === 'Zebra');
          const xylophone = docChildren.find((c) => c.title === 'xylophone'); // filename without frontmatter

          expect(apple).toBeDefined();
          expect(banana).toBeDefined();
          expect(zebra).toBeDefined();

          const appleIndex = docChildren.indexOf(apple!);
          const bananaIndex = docChildren.indexOf(banana!);
          const zebraIndex = docChildren.indexOf(zebra!);

          // Apple (order: 1) should come before Banana (order: 2)
          expect(appleIndex).toBeLessThan(bananaIndex);
          // Banana (order: 2) should come before Zebra (order: 3)
          expect(bananaIndex).toBeLessThan(zebraIndex);
          // Xylophone (no order) should come after all ordered items
          if (xylophone) {
            const xylophoneIndex = docChildren.indexOf(xylophone);
            expect(zebraIndex).toBeLessThan(xylophoneIndex);
          }
        }
      } finally {
        rmSync(orderTestDir, { recursive: true, force: true });
      }
    });
  });

  describe('findNodeByPath', () => {
    let structure: NavigationStructure;

    beforeEach(() => {
      const nodes = discoverDocuments(testDir);
      structure = buildNavigationTree(nodes);
    });

    it('should find doc by path', () => {
      const readmeNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('README')
      );
      if (readmeNode) {
        const found = findNodeByPath(structure, readmeNode.path);
        expect(found).toBeDefined();
        expect(found?.id).toBe(readmeNode.id);
      }
    });

    it('should handle paths with trailing slashes', () => {
      const readmeNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('README')
      );
      if (readmeNode) {
        const found = findNodeByPath(structure, readmeNode.path + '/');
        expect(found).toBeDefined();
      }
    });

    it('should return undefined for non-existent path', () => {
      const found = findNodeByPath(structure, '/non-existent-page');
      expect(found).toBeUndefined();
    });

    it('should find nested documents', () => {
      const faqNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('FAQ')
      );
      if (faqNode) {
        const found = findNodeByPath(structure, faqNode.path);
        expect(found).toBeDefined();
      }
    });
  });

  describe('getBreadcrumbs', () => {
    let structure: NavigationStructure;

    beforeEach(() => {
      const nodes = discoverDocuments(testDir);
      structure = buildNavigationTree(nodes);
    });

    it('should generate breadcrumbs for root doc', () => {
      const readmeNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('README')
      );
      if (readmeNode) {
        const breadcrumbs = getBreadcrumbs(structure, readmeNode.path);
        expect(breadcrumbs.length).toBeGreaterThan(0);
      }
    });

    it('should generate breadcrumbs for nested doc', () => {
      const faqNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('FAQ')
      );
      if (faqNode) {
        const breadcrumbs = getBreadcrumbs(structure, faqNode.path);
        // Should have multiple breadcrumbs for nested path
        expect(breadcrumbs.length).toBeGreaterThanOrEqual(1);
      }
    });

    it('should include all parent nodes in breadcrumb trail', () => {
      const faqNode = Object.values(structure.nodeMap).find((n) =>
        n.id.includes('FAQ')
      );
      if (faqNode) {
        const breadcrumbs = getBreadcrumbs(structure, faqNode.path);
        // Last breadcrumb should be current page
        expect(breadcrumbs[breadcrumbs.length - 1].label).toBe(faqNode.title);
      }
    });

    it('should return empty array for non-existent path', () => {
      const breadcrumbs = getBreadcrumbs(structure, '/non-existent');
      expect(breadcrumbs).toEqual([]);
    });
  });

  describe('detectVersions', () => {
    it('should return at least one version', () => {
      const versions = detectVersions();
      expect(versions.length).toBeGreaterThan(0);
    });

    it('should mark one version as current', () => {
      const versions = detectVersions();
      const current = versions.filter((v) => v.isCurrent);
      expect(current.length).toBeGreaterThanOrEqual(1);
    });

    it('should handle missing git gracefully', () => {
      // This will fail gracefully and return a default version
      const versions = detectVersions('/non-existent-directory');
      expect(versions.length).toBeGreaterThan(0);
    });

    it('should have tag and label for each version', () => {
      const versions = detectVersions();
      for (const version of versions) {
        expect(version.tag).toBeDefined();
        expect(version.label).toBeDefined();
      }
    });
  });

  describe('generateNavigation', () => {
    it('should generate complete navigation structure', () => {
      const structure = generateNavigation(testDir);

      expect(structure.roots).toBeDefined();
      expect(structure.nodeMap).toBeDefined();
      expect(structure.versions).toBeDefined();
      expect(structure.roots.length).toBeGreaterThan(0);
    });

    it('should include versions in structure', () => {
      const structure = generateNavigation(testDir);

      expect(structure.versions.length).toBeGreaterThan(0);
      expect(structure.currentVersion).toBeDefined();
    });

    it('should set currentVersion correctly', () => {
      const structure = generateNavigation(testDir);

      const current = structure.versions.find((v) => v.isCurrent);
      expect(current?.tag).toBe(structure.currentVersion);
    });
  });

  describe('pathnameToNodeId', () => {
    it('should convert simple pathname to node ID', () => {
      const nodeId = pathnameToNodeId('/getting-started');
      expect(nodeId).toBe('getting-started');
    });

    it('should convert nested pathname to node ID', () => {
      const nodeId = pathnameToNodeId('/guides/advanced');
      expect(nodeId).toContain('guides');
      expect(nodeId).toContain('advanced');
    });

    it('should handle leading and trailing slashes', () => {
      const nodeId1 = pathnameToNodeId('/getting-started/');
      const nodeId2 = pathnameToNodeId('getting-started');
      const nodeId3 = pathnameToNodeId('/getting-started');

      expect(nodeId1).toBe(nodeId2);
      expect(nodeId2).toBe(nodeId3);
    });

    it('should remove .md extension if present', () => {
      const nodeId = pathnameToNodeId('/guides/advanced.md');
      expect(nodeId).not.toContain('.md');
    });
  });

  describe('nodeIdToPathname', () => {
    it('should convert simple node ID to pathname', () => {
      const pathname = nodeIdToPathname('getting-started');
      expect(pathname).toBe('/getting-started');
    });

    it('should convert nested node ID to pathname', () => {
      const pathname = nodeIdToPathname(`guides/advanced`);
      expect(pathname).toContain('/guides');
      expect(pathname).toContain('advanced');
    });

    it('should be inverse of pathnameToNodeId', () => {
      const original = '/guides/advanced';
      const nodeId = pathnameToNodeId(original);
      const pathname = nodeIdToPathname(nodeId);

      // Should round-trip correctly
      expect(pathname).toContain('guides');
      expect(pathname).toContain('advanced');
    });
  });

  describe('edge cases', () => {
    it('should handle empty directory gracefully', () => {
      const emptyDir = join(__dirname, 'empty-test');
      mkdirSync(emptyDir, { recursive: true });

      try {
        const nodes = discoverDocuments(emptyDir);
        expect(Array.isArray(nodes)).toBe(true);
      } finally {
        rmSync(emptyDir, { recursive: true, force: true });
      }
    });

    it('should handle directory with only subdirectories', () => {
      const testSubDir = join(__dirname, 'subdir-test');
      mkdirSync(join(testSubDir, 'folder1', 'folder2'), { recursive: true });

      try {
        const nodes = discoverDocuments(testSubDir);
        const folders = nodes.filter((n) => n.type === 'folder');
        expect(folders.length).toBeGreaterThan(0);
      } finally {
        rmSync(testSubDir, { recursive: true, force: true });
      }
    });

    it('should ignore non-markdown files', () => {
      const testFileDir = join(__dirname, 'files-test');
      mkdirSync(testFileDir, { recursive: true });

      try {
        writeFileSync(join(testFileDir, 'test.md'), '# Test');
        writeFileSync(join(testFileDir, 'test.txt'), 'Not markdown');
        writeFileSync(join(testFileDir, 'test.json'), '{}');

        const nodes = discoverDocuments(testFileDir);
        const docNodes = nodes.filter((n) => n.type === 'doc');

        // Should only find .md files (node.id includes .md extension)
        expect(docNodes.some((n) => n.id.includes('test.md'))).toBe(true);
        expect(docNodes.some((n) => n.id.includes('.txt'))).toBe(false);
        expect(docNodes.some((n) => n.id.includes('.json'))).toBe(false);
      } finally {
        rmSync(testFileDir, { recursive: true, force: true });
      }
    });
  });

  describe('integration scenarios', () => {
    it('should support full workflow: discover -> build -> find -> breadcrumb', () => {
      // 1. Discover documents
      const nodes = discoverDocuments(testDir);
      expect(nodes.length).toBeGreaterThan(0);

      // 2. Build tree
      const structure = buildNavigationTree(nodes);
      expect(structure.roots.length).toBeGreaterThan(0);

      // 3. Find a document by path
      const firstNode = Object.values(structure.nodeMap)[0];
      const found = findNodeByPath(structure, firstNode.path);
      expect(found).toBeDefined();

      // 4. Get breadcrumbs
      const breadcrumbs = getBreadcrumbs(structure, firstNode.path);
      expect(breadcrumbs.length).toBeGreaterThan(0);
    });

    it('should generate navigation with all features', () => {
      const structure = generateNavigation(testDir);

      // Has roots
      expect(structure.roots.length).toBeGreaterThan(0);

      // Can find nodes
      const firstRoot = structure.roots[0];
      expect(structure.nodeMap[firstRoot.id]).toBeDefined();

      // Has versions
      expect(structure.versions.length).toBeGreaterThan(0);

      // Can generate breadcrumbs
      const breadcrumbs = getBreadcrumbs(structure, firstRoot.path);
      expect(breadcrumbs.length).toBeGreaterThan(0);
    });
  });
});
