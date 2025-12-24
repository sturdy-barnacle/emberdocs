---
title: "Installation Guide"
slug: "getting-started/installation"
author: "EmberDocs Team"
date: "2025-01-15"
tags: ["getting-started", "installation"]
published: true
order: 2
---

# Installation Guide

This guide walks you through installing and setting up EmberDocs for your project.

## Prerequisites

Before getting started, ensure you have:

- Node.js 18.0 or higher
- npm or yarn package manager
- Basic knowledge of Next.js (optional, but helpful)

## Installation Steps

### 1. Create a new project

```bash
npx create-next-app@latest my-docs --typescript
cd my-docs
```

### 2. Install EmberDocs

```bash
npm install emberdocs flexsearch react-markdown remark-gfm
```

### 3. Create documentation directory

```bash
mkdir -p docs
```

### 4. Add your first document

Create `docs/index.md`:

```markdown
---
title: "My Documentation"
slug: "index"
---

# Welcome

This is my documentation site.
```

### 5. Start the development server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your documentation.

## Configuration

EmberDocs works with zero configuration, but you can customize it. See the [Configuration Guide](/docs/api-reference/configuration) for more details.

## What's Next?

- Learn about [Quick Start](/docs/getting-started/quick-start)
- Explore [Basic Usage](/docs/guides/basic-usage)
- Check [Troubleshooting](/docs/guides/troubleshooting) if you hit any issues

## Troubleshooting

### Port already in use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- -p 3001
```

### Build errors

Clear your Next.js cache and rebuild:

```bash
rm -rf .next
npm run build
```
