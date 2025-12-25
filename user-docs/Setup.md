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
