import { readFileSync, statSync } from 'fs';
import { join } from 'path';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import React from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TableOfContents } from '@/components/TableOfContents';
import { Sidebar } from '@/components/Sidebar';
import { CodeBlock } from '@/components/CodeBlock';
import { NavigationFooter } from '@/components/NavigationFooter';
import { DocPageClient } from '@/components/DocPageClient';
import { parseMarkdown, generateSlug } from '@/lib/content';
import { discoverDocuments, buildNavigationTree } from '@/lib/navigation';
import { getPrevNextDocs } from '@/lib/nav-helpers';
import { EMBERDOCS_CONTENT_DIR, EMBERDOCS_BASE_ROUTE } from '@/lib/config';
import type { BreadcrumbItem } from '@/lib/types';

/**
 * Calculate reading time estimate based on word count
 * Average reading speed: 200-250 words per minute
 */
function calculateReadingTime(text: string): number {
  const wordsPerMinute = 225;
  const wordCount = text.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function DocPage({ params }: PageProps) {
  const { slug: slugArray } = await params;
  let slug = slugArray?.join('/') || '';
  
  // Handle empty slug (root /docs route) - load index.md
  if (slug === '') {
    slug = 'index';
  }
  
  const docPath = join(process.cwd(), EMBERDOCS_CONTENT_DIR, `${slug}.md`);
  const docsRoot = join(process.cwd(), EMBERDOCS_CONTENT_DIR);

  let content: string;
  try {
    content = readFileSync(docPath, 'utf-8');
  } catch {
    notFound();
  }

  const { frontmatter, body, toc } = parseMarkdown(content);

  // Calculate reading time
  const readingTime = calculateReadingTime(body);

  // Get file last modified time
  const stats = statSync(docPath);
  const lastModified = stats.mtime;

  // Generate navigation
  const navNodes = discoverDocuments(docsRoot);
  const { roots: navRoots } = buildNavigationTree(navNodes);

  // Get prev/next docs
  const docCurrentPath = `/${slug.replace(/\.md$/, '')}`;
  const { prev, next } = getPrevNextDocs(docCurrentPath, navRoots);

  const breadcrumbs: BreadcrumbItem[] = [{ href: EMBERDOCS_BASE_ROUTE, label: 'Docs' }];
  const pathParts = slug.split('/');
  let currentPath = EMBERDOCS_BASE_ROUTE;
  for (let i = 0; i < pathParts.length - 1; i++) {
    currentPath += '/' + pathParts[i];
    breadcrumbs.push({
      href: currentPath,
      label: pathParts[i].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    });
  }

  return (
    <>
      {/* 3-Column Layout: Sidebar + Content + TOC */}
      <div className="docs-main-layout">
        {/* Sidebar Navigation - Hidden on mobile via CSS */}
        <Sidebar items={navRoots} />

        {/* Main Content */}
        <main id="main-content" className="docs-content">
          <Breadcrumbs items={breadcrumbs} />

          <DocPageClient slug={slug} initialFrontmatter={frontmatter} />

          <h1>{frontmatter.title}</h1>

          {/* Reading Metadata */}
          <div className="docs-content-meta">
            <div className="meta-item">
              <span>📖</span>
              <span>{readingTime} min read</span>
            </div>
            <div className="meta-item">
              <span>📅</span>
              <span>
                Last updated: {new Date(lastModified).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
            {frontmatter.author && (
              <div className="meta-item">
                <span>👤</span>
                <span>{frontmatter.author}</span>
              </div>
            )}
          </div>

          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
                  code({ inline, className: _className, children, ...props }: any) {
                    // Always handle inline code
                    if (inline) {
                      return (
                        <code className="bg-[var(--code-bg)] border border-[var(--border)] rounded px-1.5 py-0.5 text-sm font-code text-[var(--amber)]" {...props}>
                          {children}
                        </code>
                      );
                    }
                    
                    // For block code, return null - let the 'pre' handler take care of it
                    // This prevents the code from being wrapped in a p tag
                    return null;
                  },
                  pre: ({ children, ...props }: any) => {
                    // If children is a code element, render CodeBlock
                    if (React.isValidElement(children) && children.type === 'code') {
                      const codeProps = children.props as { className?: string; children?: React.ReactNode };
                      const className = codeProps.className || '';
                      const match = /language-(\w+)/.exec(className);
                      const language = match ? match[1] : 'text';
                      const code = String(codeProps.children || '').replace(/\n$/, '');
                      
                      return (
                        <CodeBlock
                          code={code}
                          language={language}
                        />
                      );
                    }
                    
                    // Regular pre element (not a code block)
                    return <pre {...props}>{children}</pre>;
                  },
                  // Skip markdown h1 to avoid duplicate with page title
                  h1: () => null,
                  h2: ({ children, ...props }: any) => {
                    const text = extractTextFromChildren(children);
                    return <h2 id={generateSlug(text)} className="scroll-mt-20" {...props}>{children}</h2>;
                  },
                  h3: ({ children, ...props }: any) => {
                    const text = extractTextFromChildren(children);
                    return <h3 id={generateSlug(text)} className="scroll-mt-20" {...props}>{children}</h3>;
                  },
                  h4: ({ children, ...props }: any) => {
                    const text = extractTextFromChildren(children);
                    return <h4 id={generateSlug(text)} className="scroll-mt-20" {...props}>{children}</h4>;
                  },
                  h5: ({ children, ...props }: any) => {
                    const text = extractTextFromChildren(children);
                    return <h5 id={generateSlug(text)} className="scroll-mt-20" {...props}>{children}</h5>;
                  },
                  h6: ({ children, ...props }: any) => {
                    const text = extractTextFromChildren(children);
                    return <h6 id={generateSlug(text)} className="scroll-mt-20" {...props}>{children}</h6>;
                  },
                  p: ({ ...props }: any) => <p {...props} />,
                  ul: ({ ...props }: any) => <ul {...props} />,
                  ol: ({ ...props }: any) => <ol {...props} />,
                  li: ({ ...props }: any) => <li {...props} />,
              a: ({ ...props }: any) => <a {...props} />,
            }}
          >
            {body}
          </ReactMarkdown>

          {/* Navigation Footer */}
          <NavigationFooter prev={prev} next={next} />
        </main>

        {/* Table of Contents - Hidden below 1200px to match mockup */}
        {toc.length > 0 && <TableOfContents toc={toc} />}
      </div>
    </>
  );
}

/**
 * Extracts plain text from React children (handles nested elements, strings, etc.)
 * Used to get the full heading text for slug generation
 */
function extractTextFromChildren(children: any): string {
  if (typeof children === 'string') {
    return children;
  }
  if (typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join('');
  }
  if (children && typeof children === 'object' && 'props' in children) {
    return extractTextFromChildren(children.props?.children || '');
  }
  return '';
}

export async function generateStaticParams() {
  const { readdirSync, statSync } = require('fs');

  function getFiles(dir: string, prefix = ''): string[] {
    const files: string[] = [];
    try {
      const entries = readdirSync(dir);
      for (const entry of entries) {
        const path = join(dir, entry);
        const stat = statSync(path);
        if (stat.isDirectory()) {
          files.push(...getFiles(path, prefix ? `${prefix}/${entry}` : entry));
        } else if (entry.endsWith('.md')) {
          const slug = prefix ? `${prefix}/${entry.replace('.md', '')}` : entry.replace('.md', '');
          files.push(slug);
        }
      }
    } catch {
      // continue
    }
    return files;
  }

  const docsPath = join(process.cwd(), EMBERDOCS_CONTENT_DIR);
  const files = getFiles(docsPath);

  // Include empty slug for root /docs route (index.md)
  const params = files.map(slug => ({
    slug: slug.split('/'),
  }));

  // Add empty slug for root /docs route if index.md exists
  const indexPath = join(docsPath, 'index.md');
  try {
    statSync(indexPath);
    params.push({ slug: [] });
  } catch {
    // index.md doesn't exist, skip
  }

  return params;
}
