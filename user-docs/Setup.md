# EmberDocs Setup Guide

Goal: get a runnable EmberDocs instance locally in minutes.

## Prerequisites
- Node.js 18+ and npm.
- Clone the repo and ensure `docs/` is present for sample content.

## Install & Configure
```bash
npm install
cp .env.example .env.local  # add required secrets/keys
```
- Keep `.env.local` private; never commit it.
- Toggle optional integrations (analytics, semantic search) via env flags—defaults should work offline.

## Frontmatter Editing (Optional)

EmberDocs includes an optional frontmatter editor that allows non-technical users to edit document metadata without YAML knowledge.

### Enabling the Editor

To enable the frontmatter editing feature, set the following in your `.env.local`:

```bash
NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true
```

### Authentication Options

You can use one of two authentication methods:

#### Option 1: Development Token (Local Development)

For local development, you can use a simple token:

```bash
# Generate a secure token
openssl rand -hex 32

# Add to .env.local
EMBERDOCS_DEV_EDIT_TOKEN=your-generated-token-here
```

#### Option 2: Magic SDK (Production)

For production deployments, use Magic SDK for passwordless authentication:

1. See [Magic SDK Setup Guide](../docs/MAGIC-SDK-SETUP.md) for detailed instructions
2. Add the following to your `.env.local`:
   ```bash
   NEXT_PUBLIC_MAGIC_PUBLISHABLE_KEY=pk_live_...
   MAGIC_SECRET_KEY=sk_live_...
   EMBERDOCS_ALLOWED_EDITORS=editor1@example.com,editor2@example.com
   ```

The editor will only appear when `NEXT_PUBLIC_EMBERDOCS_ENABLE_EDITING=true` is set and at least one authentication method is configured.

## Homepage Behavior

By default, the root route (`/`) redirects to your documentation index (`index.md`). This means when users visit your deployed site, they'll see your documentation homepage immediately.

**To show the EmberDocs framework marketing landing page instead:**
- Set `EMBERDOCS_SHOW_LANDING=true` in your `.env.local`
- This is only needed for the EmberDocs framework repository itself

**Default behavior (deployed instances):**
- `/` → redirects to `/docs/index` → shows your `index.md` content
- This is the recommended setup for your own documentation site

## Configuration Options

### Custom Documentation Path

By default, EmberDocs looks for documentation in `docs/examples/`. You can change this by setting the `EMBERDOCS_CONTENT_DIR` environment variable in `.env.local`:

```bash
# Use a different folder name
EMBERDOCS_CONTENT_DIR=docs/content

# Or use a completely different structure
EMBERDOCS_CONTENT_DIR=content
EMBERDOCS_CONTENT_DIR=pages
EMBERDOCS_CONTENT_DIR=markdown
```

**Important:** After changing `EMBERDOCS_CONTENT_DIR`, rebuild the search index:
```bash
npm run build:search
```

The folder structure you choose becomes your documentation structure:
- `docs/examples/getting-started/intro.md` → `/docs/getting-started/intro`
- `docs/content/tutorials/basics.md` → `/docs/tutorials/basics`
- `content/guides/advanced.md` → `/docs/guides/advanced`

Navigation automatically reflects your folder structure.

### Custom Sidebar Ordering

By default, sidebar items are sorted alphabetically. You can customize the order by adding an `order` field to the frontmatter of your markdown files:

```markdown
---
title: Getting Started
order: 1
---

# Getting Started
```

```markdown
---
title: Installation
order: 2
---

# Installation
```

**Sorting rules:**
- Items with `order` values are sorted numerically (lower numbers first)
- Items without `order` are sorted alphabetically after ordered items
- Folders always appear before documents in the same parent
- Within each group (ordered vs. unordered), the respective sorting applies

**Example:**
If you have files with orders 1, 2, 3, and a file without an order field, the sidebar will show:
1. File with `order: 1`
2. File with `order: 2`
3. File with `order: 3`
4. File without order (alphabetically sorted)

This allows you to control sidebar order without renaming files.

### Custom Documentation Base Route

By default, documentation pages are served at `/docs/*`. You can change this URL prefix by setting the `EMBERDOCS_BASE_ROUTE` environment variable in `.env.local`:

```bash
# Use a different URL prefix
EMBERDOCS_BASE_ROUTE=/documentation  # URLs: /documentation/getting-started/intro
EMBERDOCS_BASE_ROUTE=/help           # URLs: /help/getting-started/intro
EMBERDOCS_BASE_ROUTE=/guides         # URLs: /guides/getting-started/intro
```

**Note:** The Next.js route structure uses `/docs` internally, but the `EMBERDOCS_BASE_ROUTE` setting uses rewrites to map your custom path to the internal route. This means:
- Your files stay in the same location (controlled by `EMBERDOCS_CONTENT_DIR`)
- Your URLs change (controlled by `EMBERDOCS_BASE_ROUTE`)
- All links and navigation automatically use the custom base route

**Example combination:**
```bash
EMBERDOCS_CONTENT_DIR=content              # Files stored in content/ folder
EMBERDOCS_BASE_ROUTE=/documentation        # URLs served at /documentation/*
```

This would mean:
- Files are in: `content/getting-started/intro.md`
- URLs are: `http://localhost:3000/documentation/getting-started/intro`

## Run Locally
```bash
npm run dev
# or for CI parity
npm run lint && npm run typecheck && npm run test
```
- App will serve on `http://localhost:3000` once `src/` is populated per the technical spec.

## Structure to Know
- `docs/`: developer docs/specs; align new features with these.
- `user-docs/`: user-facing guides (this file).
- `docs/planning/`: phase plans (e.g., `mvp_phase01of02.md`).
- `docs/progress/`: daily logs (`YYYY_MM_DD_progress.md`).

## Troubleshooting
- Missing dependencies? Run `npm install`.
- Failing lint/typecheck? Ensure files follow Prettier/ESLint/TS settings in repo.
- Env errors? Confirm `.env.local` exists and required keys are set.
