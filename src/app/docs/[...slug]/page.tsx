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
import { Footer } from '@/components/Footer';
import { parseMarkdown, generateSlug } from '@/lib/content';
import { discoverDocuments, buildNavigationTree } from '@/lib/navigation';
import { getPrevNextDocs } from '@/lib/nav-helpers';
import { EMBERDOCS_CONTENT_DIR, EMBERDOCS_BASE_ROUTE, EMBERDOCS_DEFAULT_AUTHOR } from '@/lib/config';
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
  // Immediately unwrap params Promise to prevent enumeration errors in dev tools
  const { slug: slugArray } = await params;
  let slug = slugArray?.join('/') || '';
  
  // Handle empty slug (root /docs route) - load index.md
  if (slug === '') {
    slug = 'index';
  }
  
  const docsRoot = join(process.cwd(), EMBERDOCS_CONTENT_DIR);

  // Try to load the file - first try direct path, then try index.md in that directory
  let docPath = join(docsRoot, `${slug}.md`);
  let content: string;
  
  try {
    content = readFileSync(docPath, 'utf-8');
  } catch {
    // If direct file doesn't exist, try index.md in that directory
    const indexPath = join(docsRoot, slug, 'index.md');
    try {
      content = readFileSync(indexPath, 'utf-8');
      docPath = indexPath;
  } catch {
    notFound();
    }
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
            {(frontmatter.author || EMBERDOCS_DEFAULT_AUTHOR) && (
              <div className="meta-item">
                <span>👤</span>
                <span>{frontmatter.author || EMBERDOCS_DEFAULT_AUTHOR}</span>
              </div>
            )}
          </div>

          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ inline, className: _className, children, ...props }: any) {
                // Detect if this is inline code (either explicitly marked or implicitly by being a short string without newlines)
                // ReactMarkdown sometimes doesn't pass inline=true for code in table cells, so we need to detect it
                const isInline = inline || (typeof children === 'string' && children.length < 200 && !children.includes('\n'));
                
                // Always handle inline code
                if (isInline) {
                  // Extract text content from children (handles strings, arrays, React elements, etc.)
                  const codeContent = extractTextFromChildren(children);
                  
                  return (
                    <code className="bg-[var(--code-bg)] border border-[var(--border)] rounded px-1.5 py-0.5 text-sm font-code text-[var(--amber)]" {...props}>
                      {codeContent}
                    </code>
                  );
                }
                
                // For block code, return the code element so the 'pre' handler can detect it
                // Extract code content for the code element
                const codeContent = typeof children === 'string' ? children : 
                                  Array.isArray(children) ? children.map((c: any) => typeof c === 'string' ? c : String(c)).join('') :
                                  String(children || '');
                
                return (
                  <code className={_className || ''} {...props}>
                    {codeContent}
                  </code>
                );
              },
              pre: ({ children, ...props }: any) => {
                // Check if children is a code element (ReactMarkdown wraps code blocks in <pre><code>)
                // The code element might be passed as a React element or as a component function
                let codeElement: any = null;
                let codeProps: any = null;
                
                if (React.isValidElement(children)) {
                  const childProps = children.props as Record<string, unknown>;
                  // Check if it's a code element by type or by props
                  if (children.type === 'code' || (typeof children.type === 'function' && children.type.name === 'code')) {
                    codeElement = children;
                    codeProps = childProps;
                  } else if (childProps && typeof childProps.className === 'string' && childProps.className.includes('language-')) {
                    // Sometimes the code element is nested differently
                    codeElement = children;
                    codeProps = childProps;
                  }
                } else if (Array.isArray(children) && children.length === 1 && React.isValidElement(children[0])) {
                  // Code might be wrapped in an array
                  const child = children[0];
                  if (child.type === 'code' || (typeof child.type === 'function' && child.type.name === 'code')) {
                    codeElement = child;
                    codeProps = child.props;
                  }
                }
                
                // If we found a code element, extract and render it
                if (codeElement && codeProps) {
                  const className = codeProps.className || '';
                  const match = /language-(\w+)/.exec(className);
                  const language = match ? match[1] : 'text';
                  
                  // Extract code content, handling various formats
                  let code = '';
                  if (typeof codeProps.children === 'string') {
                    code = codeProps.children;
                  } else if (Array.isArray(codeProps.children)) {
                    code = codeProps.children.map((child: any) => 
                      typeof child === 'string' ? child : String(child)
                    ).join('');
                  } else {
                    code = String(codeProps.children || '');
                  }
                  code = code.replace(/\n$/, '');
                  
                  return (
                    <CodeBlock
                      code={code}
                      language={language}
                    />
                  );
                }
                
                // Regular pre element (not a code block) - render children directly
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
              p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
              ul: ({ children, ...props }: any) => <ul {...props}>{children}</ul>,
              ol: ({ children, ...props }: any) => <ol {...props}>{children}</ol>,
              li: ({ children, ...props }: any) => <li {...props}>{children}</li>,
              a: ({ href, children, ...props }: any) => <a href={href} {...props}>{children}</a>,
              table: ({ ...props }: any) => (
                <div className="docs-table-wrapper">
                  <table className="docs-table" {...props} />
                </div>
              ),
              thead: ({ ...props }: any) => <thead {...props} />,
              tbody: ({ ...props }: any) => <tbody {...props} />,
              tr: ({ ...props }: any) => <tr {...props} />,
              th: ({ ...props }: any) => <th {...props} />,
              td: ({ children, ...props }: any) => <td {...props}>{children}</td>,
              blockquote: ({ ...props }: any) => <blockquote className="docs-blockquote" {...props} />,
              img: ({ src, alt, title, ...props }: any) => (
                <img src={src} alt={alt} title={title} className="docs-image" {...props} />
              ),
              hr: ({ ...props }: any) => <hr className="docs-hr" {...props} />,
              strong: ({ ...props }: any) => <strong {...props} />,
              em: ({ ...props }: any) => <em {...props} />,
              del: ({ ...props }: any) => <del className="docs-del" {...props} />,
              input: ({ checked, type, ...props }: any) => {
                if (type === 'checkbox') {
                  return (
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled
                      className="docs-checkbox"
                      readOnly
                      {...props}
                    />
                  );
                }
                return <input type={type} {...props} />;
              },
            }}
          >
            {body}
          </ReactMarkdown>

          {/* Navigation Footer */}
          <NavigationFooter prev={prev} next={next} />

          {/* Site Footer */}
          <Footer />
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
          // Check if directory has an index.md file
          const indexPath = join(path, 'index.md');
          try {
            statSync(indexPath);
            // If index.md exists, add the directory path (without /index)
            const dirSlug = prefix ? `${prefix}/${entry}` : entry;
            files.push(dirSlug);
          } catch {
            // No index.md, continue
          }
          // Recursively process subdirectories
          files.push(...getFiles(path, prefix ? `${prefix}/${entry}` : entry));
        } else if (entry.endsWith('.md')) {
          // Skip index.md files - they're handled by directory paths above
          if (entry === 'index.md') {
            continue;
          }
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
