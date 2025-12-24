---
title: "Configuration Reference"
slug: "api-reference/configuration"
author: "EmberDocs Team"
date: "2025-01-15"
tags: ["api", "configuration"]
published: true
order: 7
---

# Configuration Reference

Complete configuration options for EmberDocs.

## tailwind.config.ts

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B5CF6',
        accent: '#F59E0B',
      },
    },
  },
};

export default config;
```

## next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  staticPageGenerationTimeout: 300,
};

module.exports = nextConfig;
```

## Search Configuration

Configure search indexing:

```typescript
interface SearchIndexOptions {
  maxBodyWords?: number;      // Default: 500
  titleWeight?: number;       // Default: 3
  headingWeight?: number;     // Default: 2
  generateExcerpts?: boolean; // Default: true
}
```

## Environment Variables

Create a `.env.local` file:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=https://api.example.com

# Feature flags
NEXT_PUBLIC_ENABLE_SEARCH=true
NEXT_PUBLIC_ENABLE_ANALYTICS=false

# Analytics
NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
```

Access in your code:

```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## Metadata Configuration

Configure global metadata in `layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'EmberDocs',
  description: 'Modern documentation framework',
  keywords: ['documentation', 'next.js'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://example.com',
    title: 'EmberDocs',
    description: 'Modern documentation framework',
  },
};
```

## Build Configuration

### Search Index Build

Configure in `scripts/build-search-index.ts`:

```typescript
const index = await buildSearchIndex('./docs', {
  maxBodyWords: 500,
  titleWeight: 3,
  headingWeight: 2,
});
```

### Static Generation

```typescript
export async function generateStaticParams() {
  const docs = getDocuments();
  return docs.map(doc => ({
    slug: doc.path.split('/'),
  }));
}
```

## CSS Configuration

### Color Scheme

Define in `globals.css`:

```css
:root {
  --bg: #FFFFFF;
  --text: #111827;
  --accent: #8B5CF6;
  --border: #E5E7EB;
}

[data-theme="dark"] {
  --bg: #0F172A;
  --text: #F1F5F9;
  --accent: #8B5CF6;
  --border: #334155;
}
```

### Typography

```css
body {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
}

code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
}
```

## tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "resolveJsonModule": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## Package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "build:search": "tsx scripts/build-search-index.ts",
    "prebuild": "npm run build:search",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "jest --passWithNoTests"
  }
}
```

## Environment Setup

### Development

```bash
npm run dev
# Server running at http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
# Server running at http://localhost:3000
```

## Default Values

| Setting | Default | Type |
|---------|---------|------|
| Search max body words | 500 | number |
| Title weight | 3 | number |
| Heading weight | 2 | number |
| Generate excerpts | true | boolean |
| Dev port | 3000 | number |
| Build timeout | 60s | number |
