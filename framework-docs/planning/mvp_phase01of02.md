# MVP Phase 01 of 02 — Core Engine (Weeks 1–3)

**Goal:** Deliver a working MVP with core authoring, navigation, and search ready for early user feedback before stabilization phase.

**Duration:** 3 weeks (6 working days/week assumed; ~18 dev days)

---

## Scope

### Content Ingestion & Processing
- Markdown file parsing with YAML frontmatter support
- Automatic Table of Contents (TOC) generation from heading hierarchy
- Syntax highlighting for code blocks (Shiki or Prism.js)
- Slug generation and URL-safe filenames from doc paths

### Navigation & Routing
- Auto-generated sidebar/tree navigation from disk file structure
- Version-aware routes (e.g., `/docs/v1.0/getting-started`)
- Breadcrumb navigation and "next/prev" doc links
- Mobile-responsive nav drawer with search integration

### Search
- Client-side FlexSearch index pre-built at build time
- ⌘K (Cmd+K) command palette for search + quick navigation
- Result ranking tuned for doc relevance (title > headings > body text)
- Search highlighting and excerpt preview in results

### Theming & UI
- Baseline dark/light theme with CSS variables
- Brand-aligned typography (font family, sizes, weights)
- Color palette from `brand/EMBERDOCS-STYLE-GUIDE.md` (accent: #7f5af0)
- Responsive design: desktop, tablet, mobile

### Deployment & Infrastructure
- Ready-to-run Next.js app with no external dependencies required
- Environment-flagged optional integrations (e.g., analytics, external APIs)
- `.env.example` with all configuration options documented
- Docker Dockerfile for containerized deployment (optional)

---

## Detailed Deliverables

### D1.1: Content Pipeline Module (`src/lib/content.ts`)
- **Responsibilities:**
  - Recursively discover Markdown files in `docs/` folder
  - Parse YAML frontmatter (title, slug, published date, tags)
  - Parse Markdown → AST (Remark/Rehype pipeline)
  - Generate TOC from heading hierarchy
  - Extract metadata (word count, reading time, heading IDs)
- **Acceptance Criteria:**
  - ✅ Parses sample doc files without errors
  - ✅ TOC accurately reflects heading structure
  - ✅ Frontmatter validation (required fields: title, slug)
  - ✅ Unit tests cover edge cases (nested headings, missing frontmatter, special characters)

### D1.2: Search Indexing Module (`src/lib/search.ts`)
- **Responsibilities:**
  - Build FlexSearch index from parsed docs at build time
  - Serialize index to JSON and save to public assets
  - Expose search query function for UI
- **Acceptance Criteria:**
  - ✅ Index pre-built during `npm run build`
  - ✅ Index JSON file < 500KB for ~1000 docs
  - ✅ Search < 50ms for typical queries on 1000+ docs
  - ✅ Ranking: matches in title weighted 3x vs. body

### D1.3: Navigation Generator (`src/lib/navigation.ts`)
- **Responsibilities:**
  - Auto-generate sidebar structure from doc file tree
  - Assign routes and breadcrumbs
  - Support version detection (Git tags)
- **Acceptance Criteria:**
  - ✅ Sidebar reflects file tree structure accurately
  - ✅ Nested folders become collapsible sections
  - ✅ Active page highlighted in nav
  - ✅ Version switcher displays available Git tags

### D1.4: React Components (in `src/app/` and `src/components/`)
- **Layout Component** (`src/app/layout.tsx`):
  - Header with logo, version selector, theme toggle
  - Sidebar nav (desktop) / drawer (mobile)
  - Footer with version, build date

- **Doc Page Component** (`src/app/docs/[...slug]/page.tsx`):
  - Renders parsed Markdown with syntax highlighting
  - Sidebar TOC with active heading indicator
  - "Prev/Next" navigation links
  - Edit link (e.g., to GitHub source)

- **Search Modal/Palette** (`src/components/SearchPalette.tsx`):
  - Triggered by ⌘K / Ctrl+K
  - Keyboard navigation (arrow keys, Enter to select)
  - Shows top 5–10 results with excerpts
  - Mobile-friendly variant (modal instead of palette)

- **Theme Selector** (`src/components/ThemeToggle.tsx`):
  - Toggle dark/light mode
  - Persist to localStorage
  - Apply `data-theme="dark"|"light"` to root

- **Shared Components**:
  - `Breadcrumbs.tsx` — navigation path display
  - `TableOfContents.tsx` — heading-based sidebar nav
  - `CodeBlock.tsx` — syntax-highlighted code with copy button

### D1.5: Styling & Design Tokens (`src/app/globals.css` + Tailwind config)
- **Deliverable:**
  - CSS variables for colors (primary, accent, background, text)
  - Tailwind configuration with custom theme colors
  - Responsive breakpoints tested (mobile 375px, tablet 768px, desktop 1280px)
- **Acceptance Criteria:**
  - ✅ All components use Tailwind or CSS variables (no inline styles)
  - ✅ Dark/light theme toggle works without flash of unstyled content
  - ✅ Lighthouse accessibility score ≥ 90 (defer detailed audit to Phase 02)

### D1.6: Sample Content & Demo Data
- **Deliverable:**
  - 5–10 sample Markdown docs in `docs/examples/`
  - Example frontmatter: title, slug, author, date, tags
  - Nested folder structure to test nav generation
  - Code blocks, headings, and tables for visual testing
- **Acceptance Criteria:**
  - ✅ Sample docs render without errors
  - ✅ All navigation types (breadcrumb, sidebar, next/prev) functional
  - ✅ Search index includes sample docs; queries return results

### D1.7: Build & Deploy Setup
- **Deliverable:**
  - Next.js build configuration (output optimization, asset handling)
  - Environment variable handling (`.env.example` → `.env.local`)
  - GitHub Actions CI: `npm run lint && npm run typecheck && npm run test && npm run build` on PR
  - Deployment preview (Vercel or equivalent)
- **Acceptance Criteria:**
  - ✅ `npm run build` completes in < 30s for 1000 docs
  - ✅ Build output < 10MB (gzipped)
  - ✅ CI passes on all sample docs
  - ✅ Preview deployment succeeds (e.g., Vercel)

### D1.8: Test Suite & Coverage
- **Deliverable:**
  - Unit tests for content parsing (Jest + Testing Library)
  - Unit tests for search indexing and querying
  - Unit tests for navigation generation
  - Smoke test: render homepage + search doc page
- **Acceptance Criteria:**
  - ✅ Coverage ≥ 70% for `src/lib/` modules
  - ✅ All tests pass: `npm test`
  - ✅ Test run completes in < 10s
  - ✅ No skipped tests without justification

### D1.9: Documentation & Contributor Guides
- **Deliverable:**
  - Update `AGENTS.md` / `claude.md` with Phase 01 completion notes
  - Daily progress log: `framework-docs/progress/YYYY_MM_DD_progress.md`
  - README section: "Getting Started for Contributors"
  - API reference for content, search, and nav modules in `docs/`
- **Acceptance Criteria:**
  - ✅ New contributor can run `npm install && npm run dev` and see homepage
  - ✅ Progress logs link to related specs and PRs
  - ✅ API docs include TypeScript signatures and usage examples

---

## Weekly Milestones

### Week 1: Foundation & Content Processing
**Focus:** Project structure, content parsing, build tooling

- [ ] Content loader module (D1.1): parse Markdown, extract TOC, validate frontmatter
- [ ] Base layout scaffold: header, sidebar placeholder, footer
- [ ] Theme toggle component and dark/light CSS variables
- [ ] Sample docs created (`docs/examples/`)
- [ ] `npm run dev` works; homepage renders
- [ ] First daily progress log: `framework-docs/progress/YYYY_MM_DD_progress.md`

**Definition of Done:**
- Content parsing tests pass (≥ 70% coverage)
- Dev server runs without errors
- Sample docs display in terminal preview

---

### Week 2: Navigation, Search, and Interactive UI
**Focus:** Sidebar nav, FlexSearch index, command palette

- [ ] Navigation generator module (D1.2): auto-generate sidebar from file tree
- [ ] Search indexing module (D1.3): build FlexSearch index at build time
- [ ] Search palette component (D1.4): ⌘K trigger, result display, keyboard nav
- [ ] Doc page component: render Markdown, TOC sidebar, prev/next links
- [ ] Theme toggle functional on all pages
- [ ] Responsive design verified on mobile/tablet/desktop

**Definition of Done:**
- Nav generation tests pass; sidebar renders correctly
- Search indexing < 50ms; index JSON pre-built
- ⌘K search works on sample docs
- All components render without layout shift

---

### Week 3: Polish, Testing, and Handoff
**Focus:** Accessibility, testing, deployment readiness

- [ ] Accessibility audit (WCAG 2.1 Level AA target): keyboard nav, color contrast, ARIA labels
- [ ] Expand test suite: Playwright smoke test for doc rendering + search
- [ ] Environment variable handling: `.env.example`, env-flagged features
- [ ] GitHub Actions CI configured and passing
- [ ] Deployment preview created (Vercel or equivalent)
- [ ] Final progress log and README update
- [ ] Phase 01 retrospective: blockers, learnings, Phase 02 adjustments

**Definition of Done:**
- CI passes: lint ✅, typecheck ✅, tests ✅, build ✅
- Lighthouse accessibility score ≥ 90 (performance, best practices > 80)
- Preview deployment accessible and functional
- Phase 02 backlog refined based on Phase 01 learnings

---

## Success Metrics / KPIs

| Metric | Target | How to Measure |
|--------|--------|----------------|
| **Content Load Time** | < 1s for 1000 docs | `npm run build` output, timing logs |
| **Search Performance** | < 50ms per query | FlexSearch benchmark on sample data |
| **Build Time** | < 30s for 1000 docs | CI logs, `npm run build` timer |
| **Bundle Size** | < 10MB (gzipped) | Webpack bundle analyzer, CI logs |
| **Test Coverage** | ≥ 70% for `src/lib/` | Jest coverage report |
| **Mobile Responsiveness** | Functional on 375px–1920px | Manual testing + Playwright |
| **Accessibility (WCAG 2.1 AA)** | Lighthouse ≥ 90 | Lighthouse report in CI |
| **Documentation Completeness** | All modules documented | README, API docs, inline comments |

---

## Exit Criteria (Go/No-Go for Phase 02)

### Must-Have
- ✅ All Phase 01 deliverables (D1.1–D1.9) completed
- ✅ CI pipeline passing (lint, typecheck, test, build)
- ✅ Lighthouse accessibility ≥ 90, performance/best practices > 80
- ✅ Search functional on desktop and mobile (⌘K, results displayed)
- ✅ Nav/breadcrumbs accurate for all sample docs
- ✅ Dark/light theme toggles correctly
- ✅ Deployment preview accessible and stable

### Nice-to-Have (Defer if Time-Constrained)
- 🟡 Playwright end-to-end smoke tests (can defer to Phase 02 if needed)
- 🟡 API documentation with TypeScript examples (basic docs acceptable)
- 🟡 Docker Dockerfile for deployment (optional; focus on Vercel first)

### Known Risks & Mitigations
| Risk | Impact | Mitigation |
|------|--------|-----------|
| Markdown parser bugs (edge cases) | 🔴 High | Write unit tests early; use well-tested Remark/Rehype libs |
| Search index too large for client | 🟡 Medium | Monitor index JSON size; optimize field selection if > 500KB |
| Version detection Git complexity | 🟡 Medium | Implement fallback: no version switcher if Git unavailable |
| Mobile responsive layout delays | 🟡 Medium | Test on real devices weekly; use Tailwind responsive prefixes |
| CI flakiness (timeouts) | 🟡 Medium | Set realistic timeouts; cache node_modules in CI |

---

## Dependencies & Blockers

### External Dependencies
- **Remark/Rehype plugins:** for Markdown parsing (npm packages)
- **FlexSearch:** client-side search library (npm)
- **Shiki or Prism.js:** code syntax highlighting (npm)
- **Tailwind CSS:** styling framework (already in package.json)

### Internal Dependencies
- D1.2 (Search) depends on D1.1 (Content parsing)
- D1.3 (Nav) depends on D1.1 (Content discovery)
- D1.4 (Components) depends on D1.1, D1.2, D1.3 (content/nav/search data)
- D1.8 (Tests) depends on D1.1–D1.4 (modules to test)

### Team Dependencies
- None (single contributor assumed for MVP)

---

## Related Documents

- **Technical Spec:** `framework-docs/specs/EMBERDOCS-TECHNICAL-SPEC.md` (architecture, data structures)
- **Architecture Decisions:** `framework-docs/guides/ARCHITECTURE-DECISIONS.md` (ADL-001, ADL-003, ADL-004, ADL-005)
- **Roadmap:** `framework-docs/specs/EMBERDOCS-ROADMAP.md` (overview of Beta/v1.0 features)
- **Phase 02:** `framework-docs/planning/mvp_phase02of02.md` (stabilization)
