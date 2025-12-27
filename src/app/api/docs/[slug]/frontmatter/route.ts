import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, resolve, relative } from 'path';
import { requireAuth } from '@/lib/auth-middleware';
import { EMBERDOCS_CONTENT_DIR } from '@/lib/config';
import { formatMarkdownFile, splitMarkdownFile, validateFrontmatterData } from '@/lib/frontmatter-utils';

/**
 * POST /api/docs/[slug]/frontmatter
 * Update frontmatter for a documentation file
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  try {
    // Check authentication
    const authResult = await requireAuth(request);
    if (!authResult.authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get request body
    const body = await request.json();
    const { frontmatter } = body;

    if (!frontmatter || typeof frontmatter !== 'object') {
      return NextResponse.json({ error: 'Invalid frontmatter data' }, { status: 400 });
    }

    // Validate frontmatter
    const validation = validateFrontmatterData(frontmatter);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Invalid frontmatter', errors: validation.errors },
        { status: 400 }
      );
    }

    // Await params (Next.js 15+)
    const { slug } = await params;

    // Resolve file path
    const contentDir = resolve(process.cwd(), EMBERDOCS_CONTENT_DIR);
    const slugPath = slug.replace(/\//g, '/');
    const filePath = join(contentDir, `${slugPath}.md`);

    // Security: Ensure file is within content directory (prevent directory traversal)
    const resolvedPath = resolve(filePath);
    const relativePath = relative(contentDir, resolvedPath);
    if (relativePath.startsWith('..') || relativePath.includes('..')) {
      return NextResponse.json({ error: 'Invalid file path' }, { status: 400 });
    }

    // Check if file exists
    if (!existsSync(resolvedPath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    // Read existing file
    let existingContent: string;
    try {
      existingContent = readFileSync(resolvedPath, 'utf-8');
    } catch (error) {
      console.error('Failed to read file:', error);
      return NextResponse.json({ error: 'Failed to read file' }, { status: 500 });
    }

    // Split frontmatter and body
    const { body: markdownBody } = splitMarkdownFile(existingContent);

    // Format new file content
    const newContent = formatMarkdownFile(frontmatter, markdownBody);

    // Write file
    try {
      writeFileSync(resolvedPath, newContent, 'utf-8');
    } catch (error) {
      console.error('Failed to write file:', error);
      return NextResponse.json({ error: 'Failed to write file' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Frontmatter updated successfully' });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

