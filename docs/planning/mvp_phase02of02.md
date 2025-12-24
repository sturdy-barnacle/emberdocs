# MVP Phase 02 of 02 — Stabilization & Plugins (Weeks 4–6)

**Goal:** Stabilize Phase 01 MVP, add plugin extensibility, implement version detection, and complete documentation before beta launch.

**Duration:** 3 weeks (6 working days/week assumed; ~18 dev days)

**Prerequisite:** Phase 01 complete with all exit criteria met (CI passing, core features functional)

---

## Scope

### Quality & Reliability
- Comprehensive error handling: parse failures, missing files, invalid frontmatter
- Error boundaries and graceful degradation (show error message, suggest fixes)
- Accessibility audit (WCAG 2.1 Level AA): keyboard nav, focus management, ARIA labels, color contrast
- Performance budgets: Lighthouse targets (accessibility ≥ 95, performance ≥ 85, best practices ≥ 90)
- Telemetry hooks for observability (env-flagged; no data collection without consent)

### Plugin Extensibility
- Plugin hook system: lifecycle hooks (onBuild, onParse, onSearchIndex, onRender)
- Plugin interface documentation with TypeScript types
- Sample plugins: custom syntax highlighting, analytics integration, content transformer
- Plugin discovery and loading mechanism

### Versioning & Version Routing
- Git tag-based version detection (read git history at build time)
- Version switcher in UI; routes like `/docs/v1.0/guide` and `/docs/main/guide`
- Graceful fallbacks if Git unavailable or no tags found
- Version manifest generation at build time

### Documentation & User Guides
- **Developer Docs:** Plugin API reference, architecture deep dives, contribution guide
- **User Docs:** Setup guide, deployment guide, configuration reference, troubleshooting
- **Daily Progress Logs:** Continue logging in `docs/progress/`
- **Changelog:** Alpha/Beta release notes with breaking changes, new features, fixes
- **API Reference:** REST/GraphQL endpoints (from `emberdocs-api-spec.md`)

### Deployment & CI/CD
- GitHub Actions matrix: lint + typecheck + test + build on multiple Node versions
- Environment variable validation and documentation (`.env.example` → `.env.local`)
- Docker Dockerfile for containerized deployment (optional)
- Precompiled search index distribution (JSON artifact)

---

## Detailed Deliverables

### D2.1: Error Handling & Reliability Module (`src/lib/errors.ts`)
- **Responsibilities:**
  - Custom error types for parsing, routing, search failures
  - Error boundary component for page-level failures
  - User-friendly error messages with suggestions (e.g., "Try refreshing" or "File not found at /docs/foo.md")
  - Logging hooks for observability (console, external service if env-flagged)
- **Acceptance Criteria:**
  - ✅ Missing doc files show 404 with suggestions
  - ✅ Malformed frontmatter logged; doc skipped with warning
  - ✅ Search index load failure gracefully disables search (no hard crash)
  - ✅ Error logs include context (file path, error type, timestamp)
  - ✅ Unit tests cover all error paths

### D2.2: Accessibility Audit & Fixes
- **Responsibilities:**
  - WCAG 2.1 Level AA compliance for all UI components
  - Keyboard navigation: sidebar, search modal, doc links, theme toggle
  - Focus management: focus trap in search modal, focus restoration on close
  - Color contrast ≥ 4.5:1 for text, ≥ 3:1 for UI components
  - ARIA labels for icon buttons, landmarks for page regions
- **Acceptance Criteria:**
  - ✅ Lighthouse accessibility score ≥ 95
  - ✅ Manual keyboard navigation works on all pages (Tab, Shift+Tab, Enter, Escape)
  - ✅ Screen reader (NVDA/JAWS) can navigate docs, search results, nav
  - ✅ Color contrast checker (WCAG validator) passes all text/backgrounds
  - ✅ No axe accessibility violations (automated tool)

### D2.3: Performance Budgets & Monitoring (`src/lib/performance.ts`)
- **Responsibilities:**
  - Web Vitals tracking (LCP, FID, CLS)
  - Custom performance metrics (content load time, search index load time)
  - Performance observer hooks (report to console or external service)
  - Lighthouse benchmark integration
- **Acceptance Criteria:**
  - ✅ Lighthouse performance ≥ 85, best practices ≥ 90
  - ✅ LCP < 2.5s, FID < 100ms, CLS < 0.1 (Core Web Vitals targets)
  - ✅ Content load + render < 2s for 1000 docs
  - ✅ Search index load < 500ms on 3G throttling
  - ✅ Performance metrics logged to console in dev mode

### D2.4: Plugin Hook System & SDK (`src/lib/plugins.ts` + `docs/PLUGIN-API.md`)
- **Responsibilities:**
  - Plugin lifecycle hooks: `onBuild`, `onParseMD`, `onSearchIndex`, `onRender`
  - Plugin interface definition (TypeScript types)
  - Plugin discovery from `plugins/` folder
  - Plugin loading and error isolation (plugin errors don't crash app)
  - Example plugins (syntax highlighter theme, custom metadata extractor, analytics event emitter)
- **Acceptance Criteria:**
  - ✅ Sample plugin loads and executes without errors
  - ✅ Plugin hook signatures match API documentation
  - ✅ Plugin errors logged; app continues running
  - ✅ API documentation includes TypeScript types and usage examples
  - ✅ 2–3 sample plugins created and documented

### D2.5: Version Detection & Routing (`src/lib/versioning.ts` + `src/app/docs/[version]/[...slug]/page.tsx`)
- **Responsibilities:**
  - Read Git tags and branches at build time
  - Generate version manifest (available versions + default)
  - Route docs by version: `/docs/v1.0/guide` vs. `/docs/main/guide`
  - Version switcher UI component (dropdown in header)
  - Graceful fallbacks (no version switcher if Git unavailable)
- **Acceptance Criteria:**
  - ✅ Version manifest generated at build time
  - ✅ Routes `/docs/v1.0/guide` and `/docs/main/guide` both work (different content)
  - ✅ Version switcher displays all available versions
  - ✅ Fallback: single version if Git unavailable (no version switcher shown)
  - ✅ Unit tests cover version routing and manifest generation

### D2.6: Documentation Expansion (Docs in `docs/` and `user-docs/`)
- **Developer Documentation:**
  - `docs/PLUGIN-API.md` — plugin interface, lifecycle hooks, examples
  - `docs/ARCHITECTURE-DEEP-DIVE.md` — data flow, module responsibilities, extension points
  - `docs/CONTRIBUTING.md` — how to contribute, code style, PR process
  - API reference for `src/lib/` modules (auto-generated from JSDoc or manually curated)

- **User-Facing Documentation:**
  - `user-docs/SETUP-GUIDE.md` — installation, `.env.local`, first doc creation
  - `user-docs/DEPLOYMENT.md` — Vercel, Docker, self-hosted, environment variables
  - `user-docs/CONFIGURATION.md` — config options, theme customization, plugin setup
  - `user-docs/TROUBLESHOOTING.md` — common issues, error messages, solutions
  - `user-docs/CHANGELOG.md` — Alpha/Beta release notes (breaking changes, new features, bug fixes)

- **Acceptance Criteria:**
  - ✅ New user can follow setup guide to create first doc
  - ✅ Deployment guide covers 2+ platforms (Vercel, self-hosted)
  - ✅ Troubleshooting covers top 10 common issues
  - ✅ Changelog links to GitHub issues/PRs
  - ✅ All docs cross-linked and discoverable from README

### D2.7: Expanded Test Suite & Coverage (`tests/` folder + Playwright)
- **Deliverable:**
  - Unit tests for D2.1–D2.5 (error handling, accessibility, versioning, plugins)
  - Playwright smoke tests: navigation flow, search, version switching, mobile responsiveness
  - Coverage report: ≥ 80% for `src/lib/` modules
  - CI integration: tests run on PR, report coverage
- **Acceptance Criteria:**
  - ✅ `npm test` passes all tests (unit + Playwright)
  - ✅ Coverage ≥ 80% for `src/lib/`, ≥ 60% for `src/components/`
  - ✅ Playwright tests cover happy path (user flow) + error cases
  - ✅ Test run completes in < 20s (unit) + < 30s (Playwright)
  - ✅ Coverage report generated and accessible (e.g., in CI artifacts)

### D2.8: CI/CD Configuration & Deployment (`github/workflows/` + Dockerfile)
- **Deliverable:**
  - GitHub Actions workflow matrix (Node 18, 20; lint, typecheck, test, build)
  - Environment variable validation and documentation
  - Docker Dockerfile for containerized deployment
  - Artifact management (search index, build output)
- **Acceptance Criteria:**
  - ✅ CI passes on multiple Node versions
  - ✅ `.env.example` documents all configuration options
  - ✅ `npm run build` creates deployable artifacts
  - ✅ Docker image builds and runs without errors
  - ✅ Deployment preview (Vercel or equivalent) auto-updates on PR

### D2.9: Changelog & Release Notes (with Version Tracking)
- **Deliverable:**
  - `CHANGELOG.md` with Alpha/Beta releases
  - Release notes template for future versions
  - Version-tagged releases in Git
- **Acceptance Criteria:**
  - ✅ Changelog documents all Phase 01 + 02 features, fixes, breaking changes
  - ✅ Releases tagged in Git (e.g., `v0.1.0-alpha`, `v0.1.0-beta`)
  - ✅ Version number in `package.json` and code
  - ✅ Release notes link to related PRs/issues

---

## Weekly Milestones

### Week 1: Accessibility, Performance, Error Handling
**Focus:** Quality & reliability hardening

- [ ] Accessibility audit & fixes (D2.2): keyboard nav, ARIA labels, color contrast
- [ ] Error handling module (D2.1): error boundaries, user-friendly messages
- [ ] Performance monitoring & budgets (D2.3): Lighthouse targets, Web Vitals tracking
- [ ] Lighthouse report generation in CI
- [ ] Mobile responsiveness verified; no layout shifts

**Definition of Done:**
- Lighthouse accessibility ≥ 95, performance ≥ 85
- All error paths tested and logged
- Performance budgets documented
- No axe accessibility violations

---

### Week 2: Plugin System, Version Routing, Sample Plugins
**Focus:** Extensibility & versioning

- [ ] Plugin hook system design & implementation (D2.4)
- [ ] Plugin API documentation with TypeScript types
- [ ] 2–3 sample plugins created (e.g., syntax theme plugin, metadata extractor)
- [ ] Version detection & routing (D2.5): Git tag reading, version manifest
- [ ] Version switcher UI component and integration
- [ ] Graceful fallback for missing Git/tags

**Definition of Done:**
- Sample plugins load and execute without errors
- Version routes work (`/docs/v1.0/guide`, `/docs/main/guide`)
- Version switcher displays correctly
- Plugin API documentation complete

---

### Week 3: Documentation Sweep, Testing, CI/CD, Release Prep
**Focus:** Documentation, testing, and deployment

- [ ] Developer documentation expansion (D2.6): plugins, architecture, contributing
- [ ] User-facing documentation (D2.6): setup, deployment, troubleshooting
- [ ] Expanded test suite & Playwright smoke tests (D2.7)
- [ ] GitHub Actions CI matrix & workflow setup (D2.8)
- [ ] Docker Dockerfile for deployment (D2.8)
- [ ] Changelog & release notes (D2.9): Alpha/Beta releases
- [ ] Final retrospective: Phase 02 learnings, Beta readiness assessment

**Definition of Done:**
- CI passes on multiple Node versions
- Test coverage ≥ 80% for `src/lib/`
- All documentation written and linked from README
- Docker image builds successfully
- Changelog includes all Phase 01 + 02 features & fixes
- Ready to announce Beta release

---

## Success Metrics / KPIs

| Metric | Target | How to Measure |
|--------|--------|----------------|
| **Accessibility (WCAG 2.1 AA)** | Lighthouse ≥ 95 | Lighthouse audit, axe accessibility tool |
| **Performance** | Lighthouse ≥ 85 | Lighthouse audit, CI logs |
| **Best Practices** | Lighthouse ≥ 90 | Lighthouse audit |
| **Core Web Vitals** | LCP < 2.5s, FID < 100ms, CLS < 0.1 | web-vitals library, performance observer |
| **Test Coverage** | ≥ 80% for `src/lib/` | Jest coverage report |
| **Plugin API Completeness** | All lifecycle hooks documented | API reference + sample plugins |
| **Documentation Quality** | New user can follow guide to deployment | QA: follow user guide step-by-step |
| **CI Reliability** | 100% pass rate over 1 week | CI logs, failure analysis |
| **Build Performance** | < 30s for 1000 docs | CI logs, build timer |

---

## Exit Criteria (Go/No-Go for Beta Release)

### Must-Have
- ✅ All Phase 02 deliverables (D2.1–D2.9) completed
- ✅ Phase 01 exit criteria still passing (no regression)
- ✅ Lighthouse scores: accessibility ≥ 95, performance ≥ 85, best practices ≥ 90
- ✅ Test coverage ≥ 80% for `src/lib/`, ≥ 60% for components
- ✅ CI passing on multiple Node versions (18, 20+)
- ✅ Plugin system functional with 2+ sample plugins
- ✅ Version routing working (`/docs/v1.0/`, `/docs/main/`)
- ✅ Documentation complete: user guides + developer guides
- ✅ Changelog with Alpha/Beta release notes
- ✅ Known issues triaged with follow-up tickets (post-Beta)

### Nice-to-Have (Defer if Time-Constrained)
- 🟡 Monitoring hooks for external APM (DataDog, New Relic) — can defer to v1.0
- 🟡 Kubernetes deployment guide — self-hosted guide sufficient
- 🟡 Advanced plugin examples (custom search ranking, webhook integrations) — defer to community

---

## Known Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Plugin system is complex; scope creep | 🔴 High | Minimal plugin API (4–5 hooks); defer advanced features to v1.0 |
| Accessibility audit finds many issues | 🟡 Medium | Start early in Week 1; allocate 3–5 days for fixes |
| Git tag reading fails in CI environment | 🟡 Medium | Test in CI early; implement graceful fallback (no version switcher) |
| Performance budgets hard to hit | 🟡 Medium | Monitor bundle size weekly; use code splitting, dynamic imports |
| Documentation writing is slow | 🟡 Medium | Create templates; divide docs across week (user vs. dev docs) |
| Playwright tests are flaky | 🟡 Medium | Use explicit waits; start with happy path tests; defer complex scenarios |

---

## Dependencies & Blockers

### External Dependencies
- None (all external deps from Phase 01)

### Internal Dependencies
- D2.1–D2.3 can run in parallel (quality improvements)
- D2.4 (plugins) depends on Phase 01 complete (content/search/nav stable)
- D2.5 (versioning) depends on Phase 01 complete (routing stable)
- D2.6 (docs) can run in parallel but needs D2.4–D2.5 for plugin/version documentation
- D2.7 (tests) depends on D2.1–D2.5 (modules to test)
- D2.8 (CI/CD) depends on Phase 01 complete (build process stable)
- D2.9 (changelog) last task; no dependencies

### Team Dependencies
- None (single contributor assumed for MVP)

---

## Post-Phase-02 (Beta Planning)

After Phase 02 exit criteria met:
- **Beta Release:** Announce to early adopters (e.g., dev community, GitHub)
- **Feedback Collection:** User surveys, GitHub issues, feature requests
- **v1.0 Roadmap:** Prioritize features from Phase 02 "nice-to-have" and community requests
- **Timeline:** 4–8 weeks of Beta feedback before v1.0 release (dependent on adoption rate)

---

## Related Documents

- **Phase 01:** `docs/planning/mvp_phase01of02.md` (core engine)
- **Technical Spec:** `docs/emberdocs-technical-spec.md` (architecture)
- **Architecture Decisions:** `docs/ARCHITECTURE-DECISIONS.md` (ADL-006, ADL-007)
- **Roadmap:** `docs/emberdocs-roadmap.md` (Beta/v1.0 overview)
- **API Spec:** `docs/emberdocs-api-spec.md` (REST/GraphQL endpoints, for future documentation)
