# EmberDocs Development Roadmap

**Version:** 1.0  
**Timeline:** 16 weeks to v1.0 launch  
**Team Size:** 1-2 developers

---

## Overview

This roadmap breaks down EmberDocs development into manageable phases, prioritizing core functionality first, then progressive enhancements. Each phase includes specific deliverables, success criteria, and estimated timelines.

**Development Philosophy:**
- Ship early, iterate often
- Dogfood EmberDocs for its own documentation
- Public development (build in the open)
- Community feedback at each milestone

---

## Phase 1: Foundation (Weeks 1-4)

### Week 1: Project Setup & Core Architecture

**Objectives:**
- Initialize monorepo structure
- Set up development environment
- Establish coding standards
- Create base Next.js application

**Tasks:**
- [ ] Initialize Turborepo monorepo
- [ ] Set up packages: core, cli, react, widget
- [ ] Configure TypeScript, ESLint, Prettier
- [ ] Set up testing framework (Jest, Vitest)
- [ ] Create GitHub repository
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Configure Vercel deployment

**Deliverables:**
- Working development environment
- Empty Next.js app with routing
- Build and deploy pipeline

**Success Criteria:**
- `npm run dev` starts local server
- `npm run build` creates production build
- Push to main auto-deploys to Vercel

---

### Week 2: Markdown Processing

**Objectives:**
- Build markdown parsing pipeline
- Implement syntax highlighting
- Generate table of contents
- Extract frontmatter metadata

**Tasks:**
- [ ] Implement `parseMarkdown()` function
- [ ] Set up Remark/Rehype pipeline
- [ ] Configure Shiki for syntax highlighting
- [ ] Build TOC generator
- [ ] Create frontmatter parser (gray-matter)
- [ ] Add reading time calculator
- [ ] Write unit tests for parser

**Deliverables:**
- Markdown parser library
- Support for GFM (GitHub Flavored Markdown)
- Code blocks with syntax highlighting
- Automatic heading IDs and TOC

**Success Criteria:**
- Parse 100 markdown files in < 5 seconds
- All GFM features work correctly
- Syntax highlighting for 20+ languages
- 90% test coverage

**Example Test:**
```typescript
describe('parseMarkdown', () => {
  it('parses frontmatter and content', async () => {
    const result = await parseMarkdown('test.md');
    expect(result.metadata.title).toBe('Test Page');
    expect(result.content).toContain('<h1');
  });
});
```

---

### Week 3: Navigation System

**Objectives:**
- Auto-generate navigation from file structure
- Build sidebar component
- Implement breadcrumbs
- Add prev/next page links

**Tasks:**
- [ ] Implement `generateNavigation()` function
- [ ] Recursive directory scanning
- [x] Navigation ordering logic (frontmatter `order` field)
- [ ] Create NavItem type definitions
- [ ] Build Sidebar React component
- [ ] Implement breadcrumb component
- [ ] Add active page highlighting
- [ ] Write integration tests

**Deliverables:**
- Navigation generator
- Sidebar UI component
- Breadcrumb navigation
- Collapsible sections

**Success Criteria:**
- Correctly parses nested folder structures
- Respects custom ordering (frontmatter `order` field)
- Highlights active page
- Mobile-responsive sidebar

**Test Structure:**
```
docs/
├── index.md
├── 01-getting-started.md
├── 02-installation.md
└── api/
    ├── index.md
    └── authentication.md
```

**Expected Output:**
```json
{
  "items": [
    { "title": "Home", "path": "/" },
    { "title": "Getting Started", "path": "/getting-started" },
    { "title": "Installation", "path": "/installation" },
    {
      "title": "API",
      "path": "/api",
      "children": [
        { "title": "Overview", "path": "/api" },
        { "title": "Authentication", "path": "/api/authentication" }
      ]
    }
  ]
}
```

---

### Week 4: Search Implementation

**Objectives:**
- Build client-side search with FlexSearch
- Create search UI component
- Index generation at build time
- Keyboard shortcuts (Cmd+K)

**Tasks:**
- [ ] Integrate FlexSearch library
- [ ] Implement `buildSearchIndex()` function
- [ ] Create Search component with modal
- [ ] Add keyboard shortcut handling
- [ ] Build SearchResults component
- [ ] Implement search highlighting
- [ ] Add fuzzy search
- [ ] Performance testing

**Deliverables:**
- FlexSearch integration
- Search modal UI
- Instant search results
- Keyboard navigation

**Success Criteria:**
- Index 1000 pages in < 5 seconds
- Search returns results in < 50ms
- Cmd/Ctrl+K opens search
- Fuzzy matching works

**Search Index Structure:**
```json
[
  {
    "id": "getting-started",
    "title": "Getting Started",
    "content": "Welcome to EmberDocs...",
    "path": "/getting-started",
    "category": "Documentation"
  }
]
```

---

## Phase 2: Core Features (Weeks 5-8)

### Week 5: Layout & Design System

**Objectives:**
- Build main layout component
- Create design system with CSS variables
- Implement dark mode
- Add responsive design

**Tasks:**
- [ ] Create DocLayout component
- [ ] Build Header component
- [ ] Implement ThemeToggle
- [ ] Set up CSS variable system
- [ ] Add dark mode support
- [ ] Mobile-responsive navigation
- [ ] Table of contents sidebar
- [ ] Write Storybook stories

**Deliverables:**
- Complete layout system
- Dark/light mode toggle
- Mobile-friendly design
- Design token system

**Success Criteria:**
- Lighthouse accessibility score > 95
- Works on mobile, tablet, desktop
- Smooth dark mode transition
- < 100KB initial bundle

**CSS Variables:**
```css
:root {
  --ed-color-primary: #8B5CF6;
  --ed-color-background: #ffffff;
  --ed-color-text: #1a1a1a;
  --ed-font-sans: Inter, sans-serif;
  --ed-font-mono: 'JetBrains Mono', monospace;
  --ed-radius: 8px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --ed-color-background: #1a1a1a;
    --ed-color-text: #ffffff;
  }
}
```

---

### Week 6: Code Blocks & Content Components

**Objectives:**
- Enhanced code blocks with copy button
- Line highlighting
- Filename display
- Custom components for callouts, tabs

**Tasks:**
- [ ] Build CodeBlock component
- [ ] Add copy-to-clipboard functionality
- [ ] Implement line highlighting
- [ ] Add filename display
- [ ] Create Callout component (info, warning, error)
- [ ] Build Tabs component
- [ ] Add Mermaid diagram support
- [ ] Write component tests

**Deliverables:**
- Enhanced code blocks
- Copy button with feedback
- Callout boxes
- Tab containers

**Success Criteria:**
- One-click code copying
- Syntax highlighting for 30+ languages
- Accessible callouts (ARIA labels)
- Line numbers optional

**Code Block Example:**
```tsx
<CodeBlock
  language="typescript"
  filename="example.ts"
  highlightLines={[3, 4, 5]}
>
{`function hello() {
  console.log('Hello, world!');
}`}
</CodeBlock>
```

---

### Week 7: Configuration System

**Objectives:**
- Load and validate config file
- Support for theming
- Custom navigation
- Build-time config processing

**Tasks:**
- [ ] Create config schema (Zod)
- [ ] Implement config loader
- [ ] Add validation with helpful errors
- [ ] Build config merge system (defaults + user)
- [ ] Add environment variable support
- [ ] Create example configs
- [ ] Write config documentation

**Deliverables:**
- `emberdocs.config.js` support
- Type-safe config
- Validation with clear errors
- Example configurations

**Success Criteria:**
- Config loads in < 100ms
- Clear validation error messages
- IntelliSense support in VS Code
- Hot reload on config change

**Config Schema:**
```typescript
const configSchema = z.object({
  site: z.object({
    title: z.string(),
    description: z.string().optional(),
    url: z.string().url().optional(),
  }),
  docs: z.object({
    path: z.string().default('./docs'),
    exclude: z.array(z.string()).optional(),
  }),
  theme: z.object({
    colors: z.object({
      primary: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
    }).optional(),
  }).optional(),
});
```

---

### Week 8: CLI Tool

**Objectives:**
- Build CLI with init, dev, build commands
- Project scaffolding
- Template system
- Interactive prompts

**Tasks:**
- [ ] Set up Commander.js
- [ ] Implement `init` command
- [ ] Create project templates
- [ ] Build interactive prompts (inquirer)
- [ ] Add `dev` command (proxy to Next.js)
- [ ] Implement `build` command
- [ ] Add progress indicators
- [ ] Write CLI tests

**Deliverables:**
- Working CLI tool
- Project initialization
- Development server
- Production build

**Success Criteria:**
- `npx emberdocs init` works in < 30 seconds
- Clear progress feedback
- Helpful error messages
- Cross-platform compatibility

**CLI Commands:**
```bash
# Initialize new project
npx emberdocs init my-docs

# Start development server
npx emberdocs dev

# Build for production
npx emberdocs build

# Deploy
npx emberdocs deploy vercel
```

---

## Phase 3: Advanced Features (Weeks 9-12)

### Week 9: Versioning System

**Objectives:**
- Git tag detection
- Multi-version documentation
- Version switcher UI
- Changelog generation

**Tasks:**
- [ ] Implement `detectVersions()` function
- [ ] Build version switcher component
- [ ] Generate version directories
- [ ] Create changelog from git diff
- [ ] Add version comparison tool
- [ ] Symlink latest version
- [ ] Write versioning docs

**Deliverables:**
- Automatic versioning from git tags
- Version switcher dropdown
- Per-version documentation builds
- Changelog generation

**Success Criteria:**
- Detects all semver tags
- Builds all versions in one command
- Version switcher works correctly
- Changelog shows meaningful changes

**Version Structure:**
```
public/
├── versions/
│   ├── v1.0.0/
│   ├── v1.1.0/
│   └── v2.0.0/
└── latest/ → symlink to v2.0.0
```

---

### Week 10: AI Search (Optional)

**Objectives:**
- OpenAI/Anthropic integration
- Embedding generation
- Semantic search
- User API key support

**Tasks:**
- [ ] Build embedding generator
- [ ] Implement vector similarity search
- [ ] Add AI config to emberdocs.config.js
- [ ] Create AI search client
- [ ] Add loading states
- [ ] Implement caching
- [ ] Write cost estimation tool
- [ ] Document AI setup

**Deliverables:**
- AI-powered semantic search
- Natural language queries
- Embedding cache
- Cost tracking

**Success Criteria:**
- Generates embeddings for 100 pages in < 1 minute
- Search returns results in < 500ms
- Embeddings cached and reused
- Clear cost estimates

**AI Config:**
```javascript
module.exports = {
  search: {
    provider: 'ai',
    aiConfig: {
      provider: 'openai',
      apiKey: process.env.OPENAI_API_KEY,
      model: 'text-embedding-3-small',
    },
  },
};
```

---

### Week 11: Analytics Integration

**Objectives:**
- Firefly Stats integration
- Custom event tracking
- Privacy-friendly analytics
- Analytics dashboard

**Tasks:**
- [ ] Integrate Firefly Stats
- [ ] Add page view tracking
- [ ] Implement custom events
- [ ] Track search queries (privacy-safe)
- [ ] Build analytics config
- [ ] Add opt-out mechanism
- [ ] Create analytics guide

**Deliverables:**
- Firefly Stats integration
- Page view tracking
- Search analytics
- Privacy controls

**Success Criteria:**
- No PII collected
- Client-side tracking only
- Works without cookies
- GDPR compliant

**Analytics Events:**
```typescript
// Page view
track('page_view', {
  path: '/getting-started',
  title: 'Getting Started',
});

// Search
track('search', {
  query: 'authentication',
  resultsCount: 5,
});

// Link click
track('outbound_link', {
  url: 'https://github.com/...',
});
```

---

### Week 12: Widget & React Component

**Objectives:**
- Build embeddable widget
- Create React component library
- Integration examples
- Documentation

**Tasks:**
- [ ] Build standalone widget bundle
- [ ] Create loader script
- [ ] Package React components
- [ ] Add TypeScript definitions
- [ ] Create integration examples
- [ ] Write integration guides
- [ ] Publish to npm

**Deliverables:**
- Embeddable widget (`<script>` tag)
- React component library (`@emberdocs/react`)
- Integration examples
- Published npm packages

**Success Criteria:**
- Widget works in any website
- React components work in Next.js
- Bundle size < 50KB (gzipped)
- TypeScript support

**Widget Usage:**
```html
<script src="https://cdn.emberdocs.dev/widget.js"></script>
<div data-emberdocs="/docs"></div>
```

**React Usage:**
```tsx
import { DocsPage } from '@emberdocs/react';

export default function Docs() {
  return <DocsPage docsPath="/content/docs" />;
}
```

---

## Phase 4: Polish & Launch (Weeks 13-16)

### Week 13: Performance Optimization

**Objectives:**
- Bundle size optimization
- Code splitting
- Image optimization
- Caching strategy

**Tasks:**
- [ ] Analyze bundle with webpack-bundle-analyzer
- [ ] Implement code splitting
- [ ] Add dynamic imports
- [ ] Optimize images (Next.js Image)
- [ ] Set up CDN caching
- [ ] Add service worker (optional)
- [ ] Performance testing
- [ ] Lighthouse optimization

**Deliverables:**
- Optimized bundles
- Fast page loads
- Efficient caching
- 100 Lighthouse score

**Success Criteria:**
- Initial bundle < 100KB
- FCP < 500ms
- LCP < 1s
- TTI < 1.5s

**Performance Targets:**
```
Lighthouse Scores:
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
```

---

### Week 14: Testing & Documentation

**Objectives:**
- Comprehensive test coverage
- E2E testing
- Write documentation
- Create examples

**Tasks:**
- [ ] Write unit tests (90% coverage)
- [ ] Add integration tests
- [ ] Set up Playwright for E2E
- [ ] Create test fixtures
- [ ] Write comprehensive docs
- [ ] Build example projects
- [ ] Add troubleshooting guide
- [ ] Create video tutorials

**Deliverables:**
- 90% test coverage
- E2E test suite
- Complete documentation
- Example projects

**Success Criteria:**
- All tests passing
- No critical bugs
- Docs cover all features
- Examples work correctly

**Test Coverage Goals:**
```
Overall: 90%
- lib/markdown: 95%
- lib/navigation: 95%
- lib/search: 90%
- components: 85%
```

---

### Week 15: Migration Tools & DX

**Objectives:**
- Build migration tools
- Developer experience improvements
- Error messages
- Debugging tools

**Tasks:**
- [ ] Build Docusaurus migrator
- [ ] Build VitePress migrator
- [ ] Build GitBook migrator
- [ ] Add helpful error messages
- [ ] Create debug mode
- [ ] Build config validator
- [ ] Add development tools
- [ ] Write migration guides

**Deliverables:**
- Migration CLI commands
- Helpful error messages
- Debug utilities
- Migration documentation

**Success Criteria:**
- Successful migration from major platforms
- Clear error messages
- Easy debugging
- Smooth developer experience

**Migration Command:**
```bash
npx emberdocs migrate --from docusaurus ./my-docs
```

---

### Week 16: Launch Preparation

**Objectives:**
- Final polish
- Launch content
- Community setup
- Marketing materials

**Tasks:**
- [ ] Final bug fixes
- [ ] Polish UI details
- [ ] Write launch blog post
- [ ] Create demo sites
- [ ] Set up Discord/community
- [ ] Prepare social media content
- [ ] Submit to directories (Product Hunt, etc.)
- [ ] Create video demo

**Deliverables:**
- Production-ready v1.0
- Launch content
- Community channels
- Demo projects

**Success Criteria:**
- No critical bugs
- All documentation complete
- Demo sites live
- Ready for public launch

---

## Post-Launch Roadmap (v1.1 - v1.5)

### v1.1 (Weeks 17-20)
- Broken link detection
- Redirects management
- Custom 404 pages
- SEO improvements

### v1.2 (Weeks 21-24)
- Version comparison tool
- Advanced search filters
- Custom domains (premium)
- Team collaboration (premium)

### v1.3 (Weeks 25-28)
- GraphQL API
- Plugin system
- Theme marketplace
- Advanced analytics

### v1.4 (Weeks 29-32)
- Multi-language support
- PDF export
- Offline mode
- Progressive Web App

### v1.5 (Weeks 33-36)
- AI-powered suggestions
- Auto-generated examples
- Interactive tutorials
- Community themes

---

## Success Metrics

### Launch Goals (v1.0)

**Technical:**
- 90% test coverage
- Lighthouse score: 100/100/100/100
- < 100KB initial bundle
- < 1s load time globally

**Adoption:**
- 100 GitHub stars in first month
- 10 production deployments
- 5 community contributions
- Featured on Product Hunt

**Quality:**
- < 5 critical bugs reported
- 90% positive feedback
- Documentation completeness: 100%
- All examples working

### 6-Month Goals

**Growth:**
- 1,000 GitHub stars
- 100 production deployments
- 20+ community contributors
- 5+ ecosystem plugins

**Revenue (Premium):**
- 50 paying customers
- $2,500 MRR
- < 5% churn rate

**Community:**
- Active Discord server (100+ members)
- Weekly community calls
- Regular blog posts
- Video tutorials

---

## Risk Mitigation

### Technical Risks

**Risk:** Performance issues with large doc sites  
**Mitigation:** Early performance testing, incremental builds, pagination

**Risk:** Complex versioning edge cases  
**Mitigation:** Comprehensive test suite, clear documentation, fallback strategies

**Risk:** Search quality/speed  
**Mitigation:** Multiple search strategies, benchmarking, user testing

### Business Risks

**Risk:** Low adoption  
**Mitigation:** Strong free-to-self-host positioning, clear differentiation, community building

**Risk:** Competition from established tools  
**Mitigation:** Focus on simplicity and integration, not feature parity

**Risk:** Sustainability (free self-hosted core)  
**Mitigation:** Premium tier, ecosystem effects, consulting/support

---

## Team & Resources

### Required Skills
- Frontend development (React, Next.js)
- Node.js/TypeScript
- DevOps (CI/CD, deployment)
- Technical writing
- Community management

### Tools & Services
- GitHub (code hosting)
- Vercel (deployment)
- Figma (design)
- Discord (community)
- Stripe (payments, future)

### Budget Estimate
- Domain names: $20/year
- Development tools: $0 (OSS)
- Infrastructure: $0 (Vercel free tier)
- Marketing: $500 (launch)
- **Total Year 1:** < $1,000

---

This roadmap provides a clear path from initial development to v1.0 launch and beyond, with specific milestones and success criteria at each phase.
