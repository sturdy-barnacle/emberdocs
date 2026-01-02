# EmberDocs Quick Reference

**Bookmark this page.** Quick reference for setting up and using EmberDocs.

---

## Setup & Installation

```bash
# Clone and install
git clone https://github.com/sturdy-barnacle/emberdocs.git
cd emberdocs
npm install

# First time only: configure environment
cp .env.example .env.local

# Start development server
npm run dev

# Open in browser
open http://localhost:3000
```

---

## Common Commands

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `npm run dev` | Start development server | Local development |
| `npm run build` | Build for production | Before deploying |
| `npm run build:search` | Rebuild search index | After changing content directory or adding many docs |
| `npm start` | Start production server | Test production build locally |

---

## Creating Documentation

### 1. Create Markdown File

Place your markdown files in your documentation directory (default: `docs/examples/`):

```bash
# Default location
docs/examples/my-guide.md

# Or custom location (if EMBERDOCS_CONTENT_DIR is set)
docs/content/my-guide.md
```

### 2. Add Frontmatter

Every markdown file needs frontmatter at the top:

```markdown
---
title: "My Guide"
slug: "my-guide"
published: true
date: "2025-12-23"
author: "Your Name"
order: 1
---

# My Guide

Your content here...
```

**Required fields:**
- `title` - Document title (shown in sidebar and page header)
- `slug` - URL-safe identifier (used in URLs: `/docs/my-guide`)

**Optional fields:**
- `published` - Set to `false` to hide from navigation (default: `true`)
- `date` - Publication date
- `author` - Author name (or use `EMBERDOCS_DEFAULT_AUTHOR` env var)
- `tags` - Comma-separated tags
- `order` - Custom sidebar order (lower numbers appear first)

### 3. View Your Document

```bash
npm run dev
# Navigate to http://localhost:3000/docs/my-guide
```

---

## Configuration

### Environment Variables

All configuration is done via environment variables in `.env.local`:

**Content & Routing:**
- `EMBERDOCS_CONTENT_DIR` - Documentation directory (default: `docs/examples`)
- `EMBERDOCS_BASE_ROUTE` - URL prefix (default: `/docs`)

**Branding:**
- `EMBERDOCS_THEME` - Theme: `dark` (default), `light`, or `monochrome`
- `EMBERDOCS_COMPANY_NAME` - Company/organization name
- `EMBERDOCS_PRODUCT_NAME` - Product name (default: "EmberDocs")
- `EMBERDOCS_DEFAULT_AUTHOR` - Default author for documents
- `EMBERDOCS_PRIMARY_URL` - Primary website URL
- `EMBERDOCS_LOGO_PATH` - Path to custom logo (e.g., `/logos/my-logo.png`)

**Navigation:**
- `EMBERDOCS_HEADER_LINKS` - Header navigation links (JSON format)
- `EMBERDOCS_FOOTER_TEXT` - Footer text
- `EMBERDOCS_FOOTER_LINKS` - Footer links (JSON format)

**See [Setup Guide](Setup.md) for detailed configuration options.**

---

## Customizing Sidebar Order

Control sidebar order by adding an `order` field to frontmatter:

```markdown
---
title: Getting Started
order: 1
---
```

**Sorting rules:**
- Items with `order` are sorted numerically (1, 2, 3...)
- Items without `order` are sorted alphabetically after ordered items
- Folders appear before documents in the same parent

---

## Building & Deploying

### Build for Production

```bash
npm run build
```

This creates an optimized production build in `.next/` directory.

### Rebuild Search Index

If you change the content directory or add many new documents:

```bash
npm run build:search
```

**Note:** Search index is automatically rebuilt during `npm run build`, so you only need this for development.

### Test Production Build Locally

```bash
npm run build
npm start
# Visit http://localhost:3000
```

---

## Troubleshooting

**Documentation not appearing?**
- Check that files are in the correct directory (default: `docs/examples/`)
- Verify frontmatter has required `title` and `slug` fields
- Ensure files have `.md` extension
- Restart dev server after adding new files

**Search not working?**
- Rebuild search index: `npm run build:search`
- Check browser console for errors
- Verify search index file exists: `public/search-index.json`

**Environment variables not working?**
- Confirm `.env.local` exists (copy from `.env.example`)
- Restart dev server after changing variables
- Check variable names match exactly (case-sensitive)

**Build errors?**
- Run `npm run build` to see detailed error messages
- Check Node.js version: `node --version` (requires 18+)
- Verify all markdown files have valid frontmatter

**Styling issues?**
- Clear browser cache
- Check that Tailwind classes are valid
- Verify theme variable is set correctly

---

## Frequently Asked Questions

**Q: How do I change where my documentation files are stored?**
A: Set `EMBERDOCS_CONTENT_DIR` in `.env.local`, then rebuild search index with `npm run build:search`.

**Q: Can I use a different URL prefix than `/docs`?**
A: Yes, set `EMBERDOCS_BASE_ROUTE` in `.env.local` (e.g., `/documentation` or `/help`).

**Q: How do I customize the theme?**
A: Set `EMBERDOCS_THEME` to `dark`, `light`, or `monochrome` in `.env.local`.

**Q: How do I add a custom logo?**
A: Place logo in `public/` folder, then set `EMBERDOCS_LOGO_PATH=/path/to/logo.png` in `.env.local`.

**Q: How do I control sidebar order?**
A: Add an `order` field to your markdown frontmatter. Lower numbers appear first.

**Q: Can I hide a document from navigation?**
A: Set `published: false` in the document's frontmatter.

**Q: How do I preview the production build?**
A: Run `npm run build && npm start`, then visit `http://localhost:3000`.

**Q: Where do I ask questions or report bugs?**
A: Open an issue on [GitHub](https://github.com/sturdy-barnacle/emberdocs/issues) or use [GitHub Discussions](https://github.com/sturdy-barnacle/emberdocs/discussions).

---

## Resources

| Resource | Purpose | Path |
|----------|---------|------|
| **Setup Guide** | Complete installation and configuration | `dev-docs/Setup.md` |
| **Deployment Guide** | Deploy to Vercel, Netlify, or self-hosted | `dev-docs/Deployment.md` |
| **Style Guide** | Customize themes, colors, and branding | `brand/EMBERDOCS-STYLE-GUIDE.md` |
| **Brand Guidelines** | Logo usage and brand identity | `brand/emberdocs-brand-guidelines.md` |

---

## Need Help?

1. **Check the guides:** [Setup Guide](Setup.md) and [Deployment Guide](Deployment.md)
2. **Search existing issues:** [GitHub Issues](https://github.com/sturdy-barnacle/emberdocs/issues)
3. **Ask the community:** [GitHub Discussions](https://github.com/sturdy-barnacle/emberdocs/discussions)
4. **Report bugs:** [Open an issue](https://github.com/sturdy-barnacle/emberdocs/issues/new)

---

**Want to contribute?** See [Contributing Guidelines](AGENTS.md) for development setup and workflow.
