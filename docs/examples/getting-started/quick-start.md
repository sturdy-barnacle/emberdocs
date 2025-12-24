---
title: "Quick Start"
slug: "getting-started/quick-start"
author: "EmberDocs Team"
date: "2025-01-15"
tags: ["getting-started", "quick-start"]
published: true
order: 3
---

# Quick Start

Get up and running with EmberDocs in 5 minutes.

## 1. Initialize Your Project

```bash
# Create a new Next.js project
npx create-next-app@latest my-docs --typescript --tailwind

# Navigate to your project
cd my-docs

# Install EmberDocs dependencies
npm install emberdocs flexsearch react-markdown
```

## 2. Create Your First Document

Create a file `docs/index.md`:

```markdown
---
title: "Welcome"
slug: "index"
---

# Welcome to My Docs

This is my first documentation page!

## Features

- Easy to use
- Fast and searchable
- Beautiful by default
```

## 3. Configure Next.js Routes

Create `src/app/docs/[...slug]/page.tsx`:

```typescript
import { readFileSync } from 'fs';
import { join } from 'path';
import { parseMarkdown } from '@/lib/content';
import ReactMarkdown from 'react-markdown';

export default async function DocPage({
  params
}: {
  params: { slug: string[] }
}) {
  const slug = params.slug.join('/');
  const content = readFileSync(
    join(process.cwd(), 'docs', `${slug}.md`),
    'utf-8'
  );
  const parsed = parseMarkdown(content);

  return (
    <article>
      <h1>{parsed.frontmatter.title}</h1>
      <ReactMarkdown>
        {parsed.body}
      </ReactMarkdown>
    </article>
  );
}
```

## 4. Start Developing

```bash
npm run dev
```

Visit `http://localhost:3000/docs/index` to see your documentation!

## 5. Search

EmberDocs includes built-in full-text search:

```typescript
// In your component
import { buildSearchIndex } from '@/lib/search';

const index = await buildSearchIndex('./docs');
```

## Next Steps

- Read the [Basic Usage](/docs/guides/basic-usage) guide
- Explore [Components](/docs/api-reference/components)
- Check [Configuration](/docs/api-reference/configuration) options

## Common Tasks

### Add a new page

1. Create a new Markdown file in `docs/`
2. Add frontmatter with `title` and `slug`
3. Write your content
4. Save and refresh your browser

### Change the theme

Edit `globals.css` and modify the CSS custom properties:

```css
:root {
  --accent: #8B5CF6;
  --bg: #FFFFFF;
  /* ... */
}
```

### Enable dark mode

EmberDocs includes dark mode. Set the `data-theme` attribute:

```javascript
document.documentElement.setAttribute('data-theme', 'dark');
```
