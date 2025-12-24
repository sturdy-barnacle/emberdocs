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
  const docPath = join(process.cwd(), 'docs/examples', `${slug}.md`);
  const docsRoot = join(process.cwd(), 'docs/examples');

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

  const breadcrumbs: BreadcrumbItem[] = [{ href: '/docs', label: 'Docs' }];
  const pathParts = slug.split('/');
  let currentPath = '/docs';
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

      {/* Sidebar Navigation - Desktop only */}
      <Sidebar items={navRoots} />

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-8">
        <article className="prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-4 text-[var(--text)]">{frontmatter.title}</h1>

          {/* Reading Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted)] mb-6 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{readingTime} min read</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>
                Updated {new Date(lastModified).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
            {frontmatter.author && (
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>{frontmatter.author}</span>
              </div>
            )}
          </div>

          <div className="prose prose-invert max-w-none text-[var(--text)]">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  const language = match ? match[1] : 'text';

                  if (inline) {
                    return (
                      <code className="bg-[var(--surface)] px-1.5 py-0.5 rounded text-sm" {...props}>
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
                h1: ({ node, ...props }: any) => <h1 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                h2: ({ node, ...props }: any) => <h2 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                h3: ({ node, ...props }: any) => <h3 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                h4: ({ node, ...props }: any) => <h4 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                h5: ({ node, ...props }: any) => <h5 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                h6: ({ node, ...props }: any) => <h6 id={getTitleSlug(props.children?.[0])} className="scroll-mt-20" {...props} />,
                a: ({ node, ...props }: any) => (
                  <a className="text-[var(--accent)] hover:underline" {...props} />
                ),
              }}
            >
              {body}
            </ReactMarkdown>
          </div>
        </article>

            {toc.length > 0 && (
              <aside className="hidden lg:block">
                <TableOfContents toc={toc} />
              </aside>
            )}
          </div>

          {/* Navigation Footer */}
          <NavigationFooter prev={prev} next={next} />
        </div>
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

  const docsPath = join(process.cwd(), 'docs/examples');
  const files = getFiles(docsPath);

  return files.map(slug => ({
    slug: slug.split('/'),
  }));
}
