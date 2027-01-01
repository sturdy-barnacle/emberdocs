# EmberDocs

> **Status: TBD.** The direction of this project is being decided, so features and docs may change.

> Modern documentation framework with instant search and developer-focused design.

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-In%20Development-yellow.svg)]()
[![Next.js](https://img.shields.io/badge/Next.js-16+-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://www.typescriptlang.org/)

---

## 🚀 Quick Start

Get up and running in typically 2 minutes (with Node.js 18+ installed):

```bash
# Clone the repository
git clone https://github.com/sturdy-barnacle/emberdocs.git
cd emberdocs

# Install dependencies (~1-2 minutes)
npm install

# Configure (optional - EmberDocs works with defaults)
cp .env.example .env.local

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see your documentation site.

**Note:** The search index is automatically built during production builds (`npm run build`). For development, you can manually build it with `npm run build:search` if needed, but it's not required to get started.

**Note:** By default, the root route (`/`) redirects to your documentation index. To show the EmberDocs framework marketing landing page, set `EMBERDOCS_SHOW_LANDING=true` in `.env.local`.

### Custom Documentation Content Directory

By default, EmberDocs uses `docs/examples/` for documentation files. You can customize this by setting `EMBERDOCS_CONTENT_DIR` in `.env.local`:

```bash
# In .env.local
EMBERDOCS_CONTENT_DIR=docs/content  # Files stored in docs/content/ folder
```

After changing the directory, rebuild the search index:
```bash
npm run build:search
```

### Custom Documentation Base Route

By default, documentation pages are served at `/docs/*`. You can change this URL prefix by setting `EMBERDOCS_BASE_ROUTE` in `.env.local`:

```bash
# In .env.local
EMBERDOCS_BASE_ROUTE=/documentation  # URLs: /documentation/getting-started/intro
EMBERDOCS_BASE_ROUTE=/help           # URLs: /help/getting-started/intro
```

**Example:** Use different directory and URL:
```bash
EMBERDOCS_CONTENT_DIR=content              # Files in content/ folder
EMBERDOCS_BASE_ROUTE=/documentation        # URLs at /documentation/*
```

---

## 📖 About EmberDocs

EmberDocs is a modern documentation framework designed for developers who want:

- **Instant Search** - <50ms for typical queries (FlexSearch with ⌘K shortcuts)
- **Dark Theme First** - Developer-focused dark UI with light mode support
- **Mobile Optimized** - Touch-optimized responsive design
- **Zero Config** - Typically 2-minute setup time (with Node.js 18+ installed)
- **Privacy First** - No trackers, cookies, or third-party requests by default
- **Free Forever** - Core framework free to self-host
- **Theme Options** - Choose between dark (default), light, or monochrome theme via `EMBERDOCS_THEME`

---

## 🛠 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16+, React 18+, TypeScript 5+ |
| **Styling** | Tailwind CSS 3+ |
| **Search** | FlexSearch (client-side) |
| **Deployment** | Vercel, Netlify, or self-hosted |

---

## 📂 Project Structure

```
emberdocs/
├── docs/                          # Your documentation files
│   └── examples/                  # Default location (customize via EMBERDOCS_CONTENT_DIR)
├── public/                        # Static assets (logos, images)
├── src/                          # Framework source code
└── .env.local                     # Your configuration (create from .env.example)
```

**Key directories:**
- `docs/` - Place your markdown files here (or customize the path)
- `public/` - Add logos, images, and other static assets
- `.env.local` - Configuration file (never commit this)

---

## 📚 Documentation

### Getting Started

- **[Setup Guide](dev-docs/Setup.md)** - Complete installation and configuration guide
- **[Deployment Guide](dev-docs/Deployment.md)** - Deploy to Vercel, Netlify, or self-hosted
- **[Quick Reference](dev-docs/Quick-Reference.md)** - Common commands and configuration options

---

## 🎯 Key Features

### Core Features
- ✅ Markdown support with YAML frontmatter
- ✅ Full-text search (<50ms for typical queries)
- ✅ Dark/light/monochrome themes
- ✅ Mobile responsive design
- ✅ Code syntax highlighting
- ✅ Table of contents auto-generation

---


---


---

## 🔐 License

- **Core Framework:** Open source under the [MIT License](LICENSE)
- **Hosted Service:** Proprietary (optional premium offering - coming soon)

See **[EMBERDOCS-LICENSING.md](framework-docs/EMBERDOCS-LICENSING.md)** for details.

---

## 🤝 Support & Feedback

- **Bug Reports** - Found a bug? [Open an issue](https://github.com/sturdy-barnacle/emberdocs/issues/new?template=bug_report.md)
- **Feature Requests** - Have an idea? [Suggest a feature](https://github.com/sturdy-barnacle/emberdocs/issues/new?template=feature_request.md)
- **Questions** - Use [GitHub Discussions](https://github.com/sturdy-barnacle/emberdocs/discussions) for questions and community discussion
- **Contributing** - Want to contribute code? See [Contributing Guidelines](AGENTS.md)

---

## 🌟 Design Philosophy

1. **Minimal & Functional** - Focus on content, not decoration
2. **Developer First** - Built by developers, for developers
3. **Privacy Matters** - No tracking, no data collection
4. **Performance Obsessed** - Every millisecond counts
5. **Open & Transparent** - Open source core

---


---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [FlexSearch](https://github.com/nextapps-de/flexsearch) - Full-text search
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering
- [remark-gfm](https://github.com/remarkjs/remark-gfm) - GitHub Flavored Markdown support
- [Shiki](https://shiki.matsu.io/) - Syntax highlighting
- [Prism.js](https://prismjs.com/) - Code syntax highlighting

---

**Made with 🔥 by Kristina Quinones**
