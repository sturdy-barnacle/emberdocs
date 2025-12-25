import { readFileSync, statSync } from 'fs';
import { join } from 'path';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TableOfContents } from '@/components/TableOfContents';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { CodeBlock } from '@/components/CodeBlock';
import { NavigationFooter } from '@/components/NavigationFooter';
import { parseMarkdown } from '@/lib/content';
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
  const slug = slugArray?.join('/') || '';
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
    <div className="flex min-h-screen">
      {/* Mobile Navigation Drawer */}
      <MobileNav items={navRoots} />

      {/* 3-Column Layout: Sidebar + Content + TOC */}
      {/* Desktop (>1200px): 3 columns, Tablet (768-1200px): 2 columns, Mobile (<768px): 1 column */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_240px] max-w-[1920px] mx-auto w-full" style={{ minHeight: 'calc(100vh - 64px)' }}>
        {/* Sidebar Navigation - Hidden on mobile */}
        <Sidebar items={navRoots} />

        {/* Main Content */}
        <main className="content-area max-w-[900px] mx-auto lg:mx-0">
          <Breadcrumbs items={breadcrumbs} />

          <h1 className="text-[42px] font-bold tracking-[-0.02em] mb-4 text-[var(--text)]" style={{ lineHeight: '1.2' }}>
            {frontmatter.title}
          </h1>

          {/* Reading Metadata */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-[var(--border)] text-[14px] text-[var(--text-tertiary)]">
            <div className="flex items-center gap-1.5">
              <span>📖</span>
              <span>{readingTime} min read</span>
            </div>
            <div className="flex items-center gap-1.5">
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
              <div className="flex items-center gap-1.5">
                <span>👤</span>
                <span>{frontmatter.author}</span>
              </div>
            )}
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="text-[var(--text-secondary)] leading-relaxed">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ node, inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    const language = match ? match[1] : 'text';

                    if (inline) {
                      return (
                        <code className="bg-[var(--code-bg)] border border-[var(--border)] rounded px-1.5 py-0.5 text-sm font-code text-[var(--amber)]" {...props}>
                          {children}
                        </code>
                      );
                    }

                    return (
                      <CodeBlock
                        code={String(children).replace(/\n$/, '')}
                        language={language}
                      />
                    );
                  },
                  // Skip markdown h1 to avoid duplicate with page title
                  h1: () => null,
                  h2: ({ node, ...props }: any) => <h2 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20 text-[30px] font-bold mt-12 mb-4 text-[var(--text)]" {...props} />,
                  h3: ({ node, ...props }: any) => <h3 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20 text-[24px] font-semibold text-[var(--text)]" style={{ marginTop: '32px', marginBottom: '12px' }} {...props} />,
                  h4: ({ node, ...props }: any) => <h4 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20 text-xl font-semibold mt-6 mb-2 text-[var(--text)]" {...props} />,
                  h5: ({ node, ...props }: any) => <h5 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20 text-lg font-semibold mt-4 mb-2 text-[var(--text)]" {...props} />,
                  h6: ({ node, ...props }: any) => <h6 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20 text-base font-semibold mt-4 mb-2 text-[var(--text)]" {...props} />,
                  p: ({ node, ...props }: any) => <p className="mb-4 text-[var(--text-secondary)]" style={{ lineHeight: '1.7', fontWeight: 400 }} {...props} />,
                  ul: ({ node, ...props }: any) => <ul className="mb-4 text-[var(--text-secondary)]" style={{ paddingLeft: '24px' }} {...props} />,
                  ol: ({ node, ...props }: any) => <ol className="mb-4 text-[var(--text-secondary)]" style={{ paddingLeft: '24px' }} {...props} />,
                  li: ({ node, ...props }: any) => <li className="mb-2 text-[var(--text-secondary)]" {...props} />,
                  a: ({ node, ...props }: any) => (
                    <a className="text-[var(--purple)] hover:underline" {...props} />
                  ),
                }}
              >
                {body}
              </ReactMarkdown>
            </div>
          </div>

          {/* Navigation Footer */}
          <NavigationFooter prev={prev} next={next} />
        </main>

        {/* Table of Contents - Hidden below 1200px to match mockup */}
        {toc.length > 0 && (
          <aside className="hidden xl:block">
            <TableOfContents toc={toc} />
          </aside>
        )}
      </div>
    </div>
  );
}

function getTitleSlug(text: string): string {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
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
    } catch (error) {
      // continue
    }
    return files;
  }

  const docsPath = join(process.cwd(), EMBERDOCS_CONTENT_DIR);
  const files = getFiles(docsPath);

  return files.map(slug => ({
    slug: slug.split('/'),
  }));
}
